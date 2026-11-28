/**
 * Read-only report: who opened checkout in the last N days (default 14), how far each got, and what
 * happened. Rebuilt from the visitor log, so it also covers visits from before step-by-step checkout
 * tracking existed. Prints no names, phone numbers or emails.
 *
 *   npx tsx scripts/checkout-dropoffs.ts        # live database (.env.cloudflare)
 *   npx tsx scripts/checkout-dropoffs.ts 30     # last 30 days
 */
import { config } from "dotenv";
import { createClient } from "@libsql/client";

config({ path: ".env.cloudflare", override: true, quiet: true });
const url = process.env.DATABASE_URL ?? "";
if (!url) { console.error("No DATABASE_URL in .env.cloudflare"); process.exit(1); }
const c = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN });
const days = Number(process.argv[2] ?? 14);
const since = Date.now() - days * 86_400_000;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const q = async (sql: string, args: (string | number)[] = []) => (await c.execute({ sql, args })).rows as any[];
const ms = (v: unknown) => (Number(v) < 1e12 ? Number(v) * 1000 : Number(v));
const when = (v: unknown) => new Date(ms(v)).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const sec = (v: unknown) => `${Math.round(Number(v) / 1000)}s`;

const sessions = await q(
  `select session_id, min(created_at) at from page_views where path like '/checkout%' and created_at >= ? group by session_id order by at`,
  [since],
);
console.log(`\nCheckout visits in the last ${days} days: ${sessions.length}\n`);
let bought = 0;
for (const s of sessions) {
  const pv = await q(`select path, duration_ms, scroll_pct, device, source, city from page_views where session_id=? order by created_at`, [s.session_id]);
  const ev = await q(`select type, label from site_events where session_id=? order by created_at`, [s.session_id]);
  const done = ev.some((e) => e.type === "purchase") || pv.some((p) => String(p.path).startsWith("/order/"));
  if (done) bought++;
  const co = pv.filter((p) => String(p.path).startsWith("/checkout"));
  const coTime = co.reduce((a, p) => a + Number(p.duration_ms), 0);
  const after = pv.slice(pv.findIndex((p) => String(p.path).startsWith("/checkout")) + 1).map((p) => p.path);
  console.log(`${when(s.at)}  ${done ? "ORDERED " : "DROPPED "}  ${pv[0]?.device ?? "?"} · ${pv[0]?.source ?? "direct"} · ${pv[0]?.city ?? "?"}`);
  console.log(`   on checkout: ${sec(coTime)}, scrolled ${Math.max(0, ...co.map((p) => Number(p.scroll_pct)))}%${after.length ? ` · then went to ${after.slice(0, 4).join(" → ")}` : " · left the site"}`);
  const steps = ev.filter((e) => !["page_view"].includes(e.type)).map((e) => `${e.type}${e.label ? ` (${e.label})` : ""}`);
  if (steps.length) console.log(`   steps: ${steps.join(" → ")}`);
  console.log(`   pages: ${pv.map((p) => `${p.path} ${sec(p.duration_ms)}`).join(" → ")}\n`);
}
console.log(`Ordered: ${bought} of ${sessions.length}\n`);

const orders = await q(`select number, status, payment_method, payment_status, total, pincode, created_at from orders where created_at >= ? order by created_at`, [since]);
console.log("Orders (unpaid ones are people who left at the payment step):");
for (const o of orders) console.log(`   ${when(o.created_at)}  ${o.number}  ${o.status}  ${o.payment_method}/${o.payment_status}  ₹${Number(o.total) / 100}  pincode ${o.pincode}`);
if (!orders.length) console.log("   none");

const area = await q(`select pincode, place, created_at from area_requests where created_at >= ? order by created_at`, [since]);
console.log(`\nAsked about pincodes we don't deliver to: ${area.map((r) => `${r.pincode}${r.place ? ` (${r.place})` : ""}`).join(", ") || "none"}`);
process.exit(0);
