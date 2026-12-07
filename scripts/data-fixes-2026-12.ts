/**
 * Tidy-ups from the 7 Dec 2026 UX audit. Safe to run twice.
 *  • Spelling in option names: "Charcoal Milenge" → "Charcoal Melange", "Top ( V neck)" → "Top (V neck)".
 *  • Dollar Ultra kids' "Dark Grey" had the same swatch as "Grey Melange": a darker grey.
 *  • Lyra single colours: "Also comes in …" no longer lists the listing's own colour.
 *  • Lux Nitro pack of 4: same photo order as the pack of 3 (its first photo said "Men's", and it's in women's too).
 *   npx tsx scripts/data-fixes-2026-12.ts
 */
import "dotenv/config";
import { and, asc, eq, like, sql } from "drizzle-orm";
import { db, schema } from "../src/db";

const V = schema.variants, P = schema.products, I = schema.productImages;
for (const [from, to] of [["Charcoal Milenge", "Charcoal Melange"], ["( V neck)", "(V neck)"]]) {
  const r = await db.update(V).set({ option2: sql`replace(${V.option2}, ${from}, ${to})` }).where(like(V.option2, `%${from}%`));
  await db.update(I).set({ forOption: sql`replace(${I.forOption}, ${from}, ${to})` }).where(like(I.forOption, `%${from}%`));
  console.log(`"${from}" → "${to}": ${r.rowsAffected} option(s)`);
}
const [dk] = await db.select({ id: P.id }).from(P).where(eq(P.slug, "dollar-ultra-kids-thermal-warmer"));
if (dk) console.log("Dark Grey swatch:", (await db.update(V).set({ colorHex: "#5E5E5C" }).where(and(eq(V.productId, dk.id), like(V.option2, "%Dark Grey%")))).rowsAffected);

const ALL = ["White", "Off White", "Black", "Red", "Maroon", "Biscuit", "Navy", "Butter", "Skin"];
const list = (xs: string[]) => `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`;
for (const c of ALL) {
  const slug = `lux-lyra-premium-straight-pant-${c.toLowerCase().replace(/\s+/g, "-")}`;
  const [p] = await db.select().from(P).where(eq(P.slug, slug));
  if (!p?.description) continue;
  const next = p.description.replace(`Also comes in ${list(ALL)}.`, `Also comes in ${list(ALL.filter((x) => x !== c))}.`);
  if (next !== p.description) { await db.update(P).set({ description: next }).where(eq(P.id, p.id)); console.log(`description: ${c}`); }
}

const [three] = await db.select({ id: P.id }).from(P).where(eq(P.slug, "lux-nitro-ankle-seamless-cotton-socks"));
const [four] = await db.select({ id: P.id }).from(P).where(eq(P.slug, "lux-nitro-ankle-seamless-cotton-socks-pack-of-4"));
if (three && four) {
  const order = (await db.select().from(I).where(eq(I.productId, three.id)).orderBy(asc(I.sortOrder))).map((i) => i.url);
  for (const im of await db.select().from(I).where(eq(I.productId, four.id))) {
    const at = order.indexOf(im.url);
    if (at >= 0 && at !== im.sortOrder) await db.update(I).set({ sortOrder: at }).where(eq(I.id, im.id));
  }
  console.log("Nitro pack of 4: photo order as the pack of 3");
}
process.exit(0);
