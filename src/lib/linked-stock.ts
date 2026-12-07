/**
 * Linked stock for combos. A combo option ("White + Black") has no stock of its own: it lists the options it is
 * made of (`variants.parts`), its stock is the number of complete combos those allow, and selling one takes
 * the pieces from them. So the owner counts stock only on the single colours, and nothing is oversold.
 */
import { and, eq, gte, inArray, sql } from "drizzle-orm";
import { db as defaultDb, schema } from "@/db";

export type Part = { variantId: string; qty: number };
type StockRow = { id: string; stock: number; parts?: Part[] | null };
type Db = Pick<typeof defaultDb, "select" | "update">;

export const partsOf = (v: { parts?: unknown }): Part[] =>
  Array.isArray(v.parts) ? (v.parts as Part[]).filter((p) => p && typeof p.variantId === "string" && p.qty > 0) : [];
export const isLinked = (v: { parts?: unknown }) => partsOf(v).length > 0;

/** The fewest complete combos the parts allow (a part that's switched off or missing counts as none). */
export function linkedStock(v: StockRow, partStock: Map<string, number>) {
  const parts = partsOf(v);
  if (!parts.length) return v.stock;
  return Math.max(0, Math.min(...parts.map((p) => Math.floor(Math.max(0, partStock.get(p.variantId) ?? 0) / p.qty))));
}

/** Stock of every part these options use, by option id. */
export async function partStocks(rows: StockRow[], db: Db = defaultDb) {
  const ids = [...new Set(rows.flatMap((r) => partsOf(r).map((p) => p.variantId)))];
  const map = new Map<string, number>();
  if (!ids.length) return map;
  const found = await db.select({ id: schema.variants.id, stock: schema.variants.stock, active: schema.variants.active }).from(schema.variants).where(inArray(schema.variants.id, ids));
  for (const f of found) map.set(f.id, f.active ? f.stock : 0);
  return map;
}

/** The same options with each combo's stock worked out from its parts. */
export async function withLinkedStock<T extends StockRow>(rows: T[], db: Db = defaultDb): Promise<T[]> {
  if (!rows.some(isLinked)) return rows;
  const map = await partStocks(rows, db);
  return rows.map((r) => (isLinked(r) ? { ...r, stock: linkedStock(r, map) } : r));
}

/** Where stock actually moves when `qty` of this option is sold or put back: the option itself, or its parts. */
export async function stockTargets(db: Db, variantId: string, qty: number): Promise<{ variantId: string; productId: string; qty: number }[]> {
  const [v] = await db.select({ id: schema.variants.id, productId: schema.variants.productId, parts: schema.variants.parts }).from(schema.variants).where(eq(schema.variants.id, variantId));
  if (!v) return [];
  const parts = partsOf(v);
  if (!parts.length) return [{ variantId: v.id, productId: v.productId, qty }];
  const rows = await db.select({ id: schema.variants.id, productId: schema.variants.productId }).from(schema.variants).where(inArray(schema.variants.id, parts.map((p) => p.variantId)));
  return parts.map((p) => ({ variantId: p.variantId, productId: rows.find((r) => r.id === p.variantId)?.productId ?? v.productId, qty: p.qty * qty }));
}

/** Takes stock for `qty` of an option (its parts, for a combo). False if anything is short; the caller rolls back. */
export async function takeStock(db: Db, variantId: string, qty: number) {
  const targets = await stockTargets(db, variantId, qty);
  const done: typeof targets = [];
  for (const t of targets) {
    const r = await db.update(schema.variants).set({ stock: sql`${schema.variants.stock} - ${t.qty}` })
      .where(and(eq(schema.variants.id, t.variantId), gte(schema.variants.stock, t.qty)));
    if (!r.rowsAffected) {
      // Short on one part: put back what was already taken, so nothing is left half-taken.
      for (const d of done) await db.update(schema.variants).set({ stock: sql`${schema.variants.stock} + ${d.qty}` }).where(eq(schema.variants.id, d.variantId));
      return { ok: false as const, targets };
    }
    done.push(t);
  }
  return { ok: true as const, targets };
}

/** Puts stock back for `qty` of an option (its parts, for a combo). */
export async function returnStock(db: Db, variantId: string, qty: number) {
  const targets = await stockTargets(db, variantId, qty);
  for (const t of targets) await db.update(schema.variants).set({ stock: sql`${schema.variants.stock} + ${t.qty}` }).where(eq(schema.variants.id, t.variantId));
  return targets;
}
