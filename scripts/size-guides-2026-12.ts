/**
 * 7 Dec 2026: a size guide on every listing that has sizes, and proper photos for Lux Lyra "Pick any 3 / 4".
 *  • Dollar Bigboss trunks and vests, Leher vests: the Bigboss chart (waist or chest in cm, with S–XXL).
 *  • Kids' night suits: the sheet's sizes 1–9 by age.
 *  • Dollar Ultra Women Thermal: Dollar's own women's chart (from its photo, which now shows in the guide).
 *  • Lux Lyra: free size, elastic waist.
 *  • Pick any 3 / 4: a cover with grey "your colour here" pants, numbered, and a grid of all 9 colours.
 * Safe to run twice.   npx tsx scripts/size-guides-2026-12.ts
 */
import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { and, asc, eq, inArray, like, sql } from "drizzle-orm";
import { db, schema } from "../src/db";
import { saveImage, uploadDir } from "../src/lib/storage";
import { newId } from "../src/lib/utils";

const P = schema.products, I = schema.productImages;
type Chart = { title: string; columns: string[]; rows: string[][] }[];
const BRAND = ["S", "M", "L", "XL", "XXL"];
const cm = [80, 85, 90, 95, 100];

async function set(slugs: string[], v: { sizeChart?: Chart; sizeGuide?: string | null }) {
  const r = await db.update(P).set({ ...v, updatedAt: Date.now() }).where(inArray(P.slug, slugs));
  console.log(`size guide: ${slugs.length} listing(s) (${r.rowsAffected} updated) ${slugs[0]}${slugs.length > 1 ? " …" : ""}`);
}

/* ---------- size guides ---------- */
async function guides() {
  const waist: Chart = [{ title: "Dollar Bigboss size chart", columns: ["Size", "Brand size", "Waist (cm)"], rows: cm.map((n, i) => [`${n} cm`, BRAND[i], String(n)]) }];
  const chest: Chart = [{ title: "Dollar size chart", columns: ["Size", "Brand size", "Chest (cm)"], rows: cm.map((n, i) => [`${n} cm`, BRAND[i], String(n)]) }];
  await set(["dollar-bigboss-long-trunk-h-shape", "dollar-bigboss-long-trunk-h-shape-pack-of-4"], { sizeChart: waist, sizeGuide: "Sizes are your waist in cm, from Dollar's chart." });
  await set(["dollar-bigboss-brief-frenchie", "dollar-bigboss-brief-frenchie-pack-of-4"], { sizeGuide: "Sizes are your waist in cm, from Dollar's chart." });
  await set(["dollar-bigboss-vest-white-lining", "dollar-bigboss-vest-white-lining-pack-of-4", "dollar-leher-vest-white-plain", "dollar-leher-vest-white-plain-pack-of-4"], { sizeChart: chest, sizeGuide: "Sizes are your chest in cm, measured around the fullest part." });

  const ages: [string, string][] = [["1–1.5 Y", "1 to 1.5 years"], ["1.5–2 Y", "1.5 to 2 years"], ["2–3 Y", "2 to 3 years"], ["3–4 Y", "3 to 4 years"], ["4–5 Y", "4 to 5 years"], ["5–6 Y", "5 to 6 years"], ["6–7 Y", "6 to 7 years"], ["7–8 Y", "7 to 8 years"], ["8–9 Y", "8 to 9 years"]];
  const night: Chart = [{ title: "Night suit sizes", columns: ["Size", "Tag size", "Age"], rows: ages.map(([s, a], i) => [s, String(i + 1), a]) }];
  const ns = (await db.select({ slug: P.slug }).from(P).where(like(P.slug, "kids-soft-cotton-night-suit%"))).map((r) => r.slug);
  await set(ns, { sizeChart: night, sizeGuide: "Each age has its own listing. The number on the tag is the size." });

  await set(["thermal-top"], { sizeChart: [{ title: "Dollar Ultra women's size chart", columns: ["Size", "Chest (cm)", "Waist (cm)"], rows: cm.map((n, i) => [BRAND[i], String(n), String(n)]) }], sizeGuide: "From Dollar's women's size chart (in the photos)." });
  const [wt] = await db.select({ id: P.id }).from(P).where(eq(P.slug, "thermal-top"));
  if (wt) await db.update(I).set({ alt: "Dollar Ultra women's size chart, chest and waist in cm" }).where(and(eq(I.productId, wt.id), like(I.url, "%kggraqpus5if2g4xvlkr%")));

  const lyra = (await db.select({ slug: P.slug }).from(P).where(like(P.slug, "lux-lyra-premium-straight-pant%"))).map((r) => r.slug);
  await set(lyra, { sizeGuide: "Free size: one size, with an elastic waist." });
}

/* ---------- Pick any 3 / 4 photos ---------- */
const SW: Record<string, string> = { White: "#F7F7F5", "Off White": "#EFE8DA", Black: "#1F1E1D", Red: "#B3261E", Maroon: "#6E2A2A", Biscuit: "#D3A565", Navy: "#2A3486", Butter: "#EFE7D2", Skin: "#EBC594" };
const FONT = `font-family="DejaVu Sans, Arial, sans-serif" font-weight="700"`;
const W = 1080, H = 1440, INK = "#3b1f1f", MAROON = "#7a1f2b";

async function readImage(url: string) {
  if (url.startsWith("/media/")) return fs.readFile(path.join(uploadDir(), url.slice(7)));
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Couldn't download ${url}`);
  return Buffer.from(await r.arrayBuffer());
}
/** The navy pants turned plain grey, folds kept: a "your colour here" placeholder. */
async function greyPants(file: Buffer) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height, m = Buffer.alloc(n);
  for (let p = 0; p < n; p++) { const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2]; if (b > r * 1.3 + 6 && b > g * 1.15 + 4) m[p] = 255; }
  const soft = await sharp(m, { raw: { width: info.width, height: info.height, channels: 1 } }).blur(4).extractChannel(0).raw().toBuffer();
  const out = Buffer.from(data);
  for (let p = 0; p < n; p++) {
    const a = Math.min(1, Math.max(0, (soft[p] - 70) / 110));
    if (!a) continue;
    const l = 0.3 * data[p * 3] + 0.59 * data[p * 3 + 1] + 0.11 * data[p * 3 + 2], v = Math.min(228, 118 + l * 1.15);
    for (let c = 0; c < 3; c++) out[p * 3 + c] = Math.round(data[p * 3 + c] * (1 - a) + (v + (c === 2 ? 2 : 0)) * a);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).jpeg({ quality: 90 }).toBuffer();
}
async function pickCover(grey: Buffer, n: number, each: number) {
  // Figures on top; the words at the bottom, clear of the card's discount badge and heart.
  const panel = W / n, scale = n === 3 ? 0.68 : 0.6, iw = Math.round(1080 * scale), ih = Math.round(1440 * scale);
  const fig = await sharp(grey).resize(iw, ih).extract({ left: Math.round((iw - panel) / 2), top: 0, width: Math.round(panel), height: ih }).toBuffer();
  const top = 50, band = top + ih + 10;
  const dots = Object.values(SW).map((hex, i) => `<circle cx="${W / 2 + (i - 4) * 62}" cy="${H - 120}" r="22" fill="${hex}" stroke="#bbb" stroke-width="2"/>`).join("");
  const r = n === 3 ? 42 : 36;
  const marks = Array.from({ length: n }, (_, i) => { const cx = panel * i + panel / 2 + 4, cy = top + ih * 0.56; return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${MAROON}" stroke="#fff" stroke-width="5"/><text x="${cx}" y="${cy + r * 0.4}" ${FONT} font-size="${r * 1.15}" fill="#fff" text-anchor="middle">${i + 1}</text>`; }).join("");
  const svg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    ${marks}
    <rect x="0" y="${band}" width="${W}" height="${H - band}" fill="#fff"/>
    <text x="${W / 2}" y="${band + (H - band) * 0.33}" ${FONT} font-size="100" fill="${INK}" text-anchor="middle" letter-spacing="2">PICK ANY ${n}</text>
    <text x="${W / 2}" y="${band + (H - band) * 0.33 + 70}" ${FONT} font-size="48" fill="${MAROON}" text-anchor="middle">₹${each} each · any colours</text>
    ${dots}</svg>`);
  return sharp({ create: { width: W, height: H, channels: 3, background: "#f3f1ee" } })
    .composite([...Array.from({ length: n }, (_, i) => ({ input: fig, left: Math.round(panel * i), top })), { input: svg, left: 0, top: 0 }]).jpeg({ quality: 86 }).toBuffer();
}
async function colourGrid(covers: Record<string, Buffer>) {
  const cw = W / 3, ch = (H - 140) / 3;
  const tiles = await Promise.all(Object.keys(SW).map((c) => sharp(covers[c]).resize(Math.round(cw), Math.round(ch), { fit: "cover", position: "top" }).toBuffer()));
  const labels = Object.keys(SW).map((c, i) => { const x = (i % 3) * cw, y = 140 + Math.floor(i / 3) * ch; return `<rect x="${x + 10}" y="${y + ch - 62}" width="${cw - 20}" height="50" rx="6" fill="#fff" fill-opacity="0.92"/><circle cx="${x + 40}" cy="${y + ch - 37}" r="13" fill="${SW[c]}" stroke="#aaa" stroke-width="2"/><text x="${x + 62}" y="${y + ch - 25}" ${FONT} font-size="32" fill="${INK}">${c}</text>`; }).join("");
  const svg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><text x="${W / 2}" y="92" ${FONT} font-size="60" fill="${INK}" text-anchor="middle">9 colours, mix as you like</text>
    ${[1, 2].map((k) => `<rect x="${k * cw - 2}" y="140" width="4" height="${H - 140}" fill="#fff"/><rect x="0" y="${140 + k * ch - 2}" width="${W}" height="4" fill="#fff"/>`).join("")}${labels}</svg>`);
  return sharp({ create: { width: W, height: H, channels: 3, background: "#fff" } })
    .composite([...tiles.map((t, i) => ({ input: t, left: Math.round((i % 3) * cw), top: Math.round(140 + Math.floor(i / 3) * ch) })), { input: svg, left: 0, top: 0 }]).jpeg({ quality: 86 }).toBuffer();
}

async function pickPhotos() {
  const LYRA = "lux-lyra-premium-straight-pant";
  const picks = [{ slug: LYRA, n: 3, each: 525 }, { slug: `${LYRA}-pick-any-4`, n: 4, each: 500 }];
  const covers: Record<string, Buffer> = {};
  for (const c of Object.keys(SW)) {
    const [p] = await db.select({ id: P.id }).from(P).where(eq(P.slug, `${LYRA}-${c.toLowerCase().replace(/\s+/g, "-")}`));
    const [im] = p ? await db.select().from(I).where(eq(I.productId, p.id)).orderBy(asc(I.sortOrder)).limit(1) : [];
    if (!im) { console.log(`Pick photos skipped: no ${c} listing photo`); return; }
    covers[c] = await readImage(im.url);
  }
  let grid: string | null = null;
  for (const k of picks) {
    const [p] = await db.select().from(P).where(eq(P.slug, k.slug));
    if (!p) { console.log(`${k.slug}: not found`); continue; }
    const alt = `Lux Lyra Premium Straight Pant – Pick any ${k.n}`;
    const have = await db.select().from(I).where(eq(I.productId, p.id));
    if (have.some((i) => i.alt === `${alt}: choose ${k.n} colours`)) { console.log(`= ${alt}: photos already there`); continue; }
    const cover = await saveImage(await pickCover(await greyPants(covers.Navy), k.n, k.each));
    // The first version of the cover (words at the top) is swapped in place.
    const old = have.find((i) => i.alt === `${alt}: pick ${k.n} colours`);
    if (old) { await db.update(I).set({ url: cover, alt: `${alt}: choose ${k.n} colours` }).where(eq(I.id, old.id)); console.log(`~ ${alt}: new cover`); continue; }
    grid ??= await saveImage(await colourGrid(covers));
    // The two new photos go first; the colour photos follow, as before.
    await db.update(I).set({ sortOrder: sql`${I.sortOrder} + 2` }).where(eq(I.productId, p.id));
    await db.insert(I).values([
      { id: newId(), productId: p.id, url: cover, alt: `${alt}: choose ${k.n} colours`, sortOrder: 0, forOption: null },
      { id: newId(), productId: p.id, url: grid, alt: "Lux Lyra Premium Straight Pant in 9 colours", sortOrder: 1, forOption: null },
    ]);
    console.log(`+ ${alt}: cover and colour grid`);
  }
}

await guides();
await pickPhotos();
process.exit(0);
