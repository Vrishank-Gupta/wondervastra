/**
 * The owner's listing sheet, 7 Dec 2026: every colour and every combo is its own listing, so the shop has more to
 * scroll and each card shows exactly what you get.
 *
 * Lux Lyra Premium Straight Pant (sheet "Lux Lyra Premium Pant Combo", listed at the top):
 *   • 9 single-colour listings at ₹599 (MRP ₹725). Each colour's option moves from the old listing, so its stock,
 *     code and history move with it, and its photos are copied.
 *   • 45 combo-of-2 listings from the sheet at ₹1,149 (MRP ₹1,450). A combo has no stock of its own: it is made
 *     from the single colours (`variants.parts`), so the owner counts stock only on the 9 colours. Cover photo:
 *     the two colours side by side.
 *   • The old listing (same address) becomes "Pick any 3 or 4": 3 for ₹1,575, 4 for ₹2,000, any colours.
 * Innerwear and ankle socks (sheet "Innerwear Combo"): the pack of 4 gets its own listing beside the pack of 2 (or 3).
 *
 * Nothing is deleted. Safe to run twice: whatever is already done is skipped.
 *   npx tsx scripts/split-listings-2026-12.ts
 */
import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "../src/db";
import { comboName } from "../src/lib/combos";
import { partsOf } from "../src/lib/linked-stock";
import { saveImage, uploadDir } from "../src/lib/storage";
import { newId } from "../src/lib/utils";

const P = schema.products, V = schema.variants, I = schema.productImages;
type Product = typeof P.$inferSelect;
const now = Date.now();
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const code = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

async function bySlug(slug: string) {
  return (await db.select().from(P).where(eq(P.slug, slug)))[0] as Product | undefined;
}
/** A new listing with the same settings as `from` (brand, category, delivery, returns, tax code …). */
async function copyListing(from: Product, set: Partial<typeof P.$inferInsert> & { name: string; slug: string; price: number }) {
  const id = newId();
  const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = from;
  await db.insert(P).values({ ...rest, id, packs: [], minPieces: 1, comboFrom: null, comboAbove: null, seoTitle: null, seoDescription: null, createdAt: now, updatedAt: now, ...set });
  return id;
}
async function images(productId: string) {
  return db.select().from(I).where(eq(I.productId, productId)).orderBy(asc(I.sortOrder));
}
async function addImages(productId: string, list: { url: string; alt: string }[]) {
  if (list.length) await db.insert(I).values(list.map((im, i) => ({ id: newId(), productId, url: im.url, alt: im.alt, sortOrder: i, forOption: null })));
}
async function readImage(url: string) {
  if (url.startsWith("/media/")) return fs.readFile(path.join(uploadDir(), url.slice(7)));
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Couldn't download ${url}`);
  return Buffer.from(await r.arrayBuffer());
}
/** Two photos side by side, each colour's name under it. */
async function comboCover(a: Buffer, b: Buffer, la: string, lb: string) {
  const W = 1080, H = 1440, half = W / 2;
  const crop = (f: Buffer) => sharp(f).resize(W, H, { fit: "cover" }).extract({ left: 270, top: 0, width: half, height: H }).toBuffer();
  const font = `font-family="DejaVu Sans, Arial, sans-serif" font-weight="700"`;
  const label = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect x="${half - 3}" y="0" width="6" height="${H}" fill="#fff"/>
    <rect x="0" y="${H - 120}" width="${W}" height="120" fill="#fff" fill-opacity="0.92"/>
    <text x="${half / 2}" y="${H - 48}" ${font} font-size="48" fill="#3b1f1f" text-anchor="middle">${la}</text>
    <text x="${half * 1.5}" y="${H - 48}" ${font} font-size="48" fill="#3b1f1f" text-anchor="middle">${lb}</text>
    <circle cx="${half}" cy="${H - 60}" r="40" fill="#7a1f2b"/>
    <text x="${half}" y="${H - 44}" ${font} font-size="46" fill="#fff" text-anchor="middle">+</text>
  </svg>`);
  return sharp({ create: { width: W, height: H, channels: 3, background: "#fff" } })
    .composite([{ input: await crop(a), left: 0, top: 0 }, { input: await crop(b), left: half, top: 0 }, { input: label, left: 0, top: 0 }])
    .jpeg({ quality: 85 }).toBuffer();
}

/* ---------------- Lux Lyra ---------------- */
const LYRA = "lux-lyra-premium-straight-pant";
const NAME = "Lux Lyra Premium Straight Pant";
const COLOURS = ["White", "Off White", "Black", "Red", "Maroon", "Biscuit", "Navy", "Butter", "Skin"];
// The sheet's combos of 2, in its order: every pair of different colours, then two of the same.
const PAIRS: [string, string][] = [
  ...COLOURS.flatMap((a, i) => COLOURS.slice(i + 1).map((b) => [a, b] as [string, string])),
  ...COLOURS.map((c) => [c, c] as [string, string]),
];
// Sheet order is White, Off White, Black, Red, Maroon, Biscuit, Navy, Butter, Skin.
// Butter's first photo is a close-up from behind; its full-length photo makes the better cover.
const COVER: Record<string, string> = { Butter: "yyuqa6s3bforsdrjr3l8" };

async function lyra() {
  const main = await bySlug(LYRA);
  if (!main) { console.log(`${LYRA}: not found, Lyra skipped`); return; }
  const photos = await images(main.id);
  const photosOf = (c: string) => {
    const own = photos.filter((p) => p.forOption === c);
    const first = own.find((p) => COVER[c] && p.url.includes(COVER[c]));
    return first ? [first, ...own.filter((p) => p !== first)] : own;
  };

  // 1. One listing per colour, carrying that colour's option (stock, code and history).
  const single = new Map<string, { productId: string; variantId: string; cover: string }>();
  for (const [i, c] of COLOURS.entries()) {
    const slug = `${LYRA}-${slugOf(c)}`;
    let p = await bySlug(slug);
    if (!p) {
      await copyListing(main, {
        name: `${NAME} – ${c}`, slug, price: 59900, compareAtPrice: 72500, featured: true, createdAt: now + (COLOURS.length - i) * 1000,
        shortDescription: `Lux Lyra premium straight pant in ${c}, free size. Also in 8 more colours, in combos of 2, and in packs of 3 or 4.`,
        description: [
          `Lux Lyra premium straight pant in ${c}. Free size.`,
          "Also comes in White, Off White, Black, Red, Maroon, Biscuit, Navy, Butter and Skin.",
          "Want more than one? Combos of 2 are ₹1,149, or pick any 3 for ₹1,575 or any 4 for ₹2,000 on the “Pick any 3 or 4” listing.",
        ].join("\n"),
      });
      p = (await bySlug(slug))!;
      console.log(`+ ${p.name}`);
    }
    let [v] = await db.select().from(V).where(eq(V.productId, p.id));
    if (!v) {
      const [old] = await db.select().from(V).where(and(eq(V.productId, main.id), eq(V.option2, c), sql`${V.parts} = '[]'`));
      if (!old) throw new Error(`${NAME}: no ${c} option to move`);
      await db.update(V).set({ productId: p.id, sortOrder: 0, price: null, mrp: null }).where(eq(V.id, old.id));
      v = { ...old, productId: p.id };
      console.log(`  moved ${c} (stock ${old.stock})`);
    }
    if (!(await images(p.id)).length) await addImages(p.id, photosOf(c).map((im) => ({ url: im.url, alt: `${NAME}, ${c}` })));
    const cover = (await images(p.id))[0]?.url;
    if (!cover) throw new Error(`${c} has no photos`);
    single.set(c, { productId: p.id, variantId: v.id, cover });
  }

  // 2. The old listing becomes "Pick any 3 or 4", its colours made from the single listings.
  const mainVars = await db.select().from(V).where(eq(V.productId, main.id));
  for (const [i, c] of COLOURS.entries()) {
    const s = single.get(c)!;
    const has = mainVars.find((v) => v.option2 === c && partsOf(v).length);
    if (has) continue;
    const [sv] = await db.select().from(V).where(eq(V.id, s.variantId));
    await db.insert(V).values({ id: newId(), productId: main.id, sku: `${sv.sku ?? `LUX-LYRA-${code(c)}`}-PICK`, option1: "Free size", option2: c, colorHex: sv.colorHex, stock: 0, active: true, sortOrder: i, parts: [{ variantId: s.variantId, qty: 1 }] });
  }
  await db.update(P).set({
    name: `${NAME} – Pick any 3 or 4`, featured: true, packs: [{ pieces: 3, price: 157500 }, { pieces: 4, price: 200000 }], minPieces: 3, updatedAt: now, createdAt: now + 20_000,
    shortDescription: "Pick any 3 Lux Lyra premium pants for ₹1,575 (₹525 each) or any 4 for ₹2,000 (₹500 each), in any colours.",
    description: [
      "Make your own pack of Lux Lyra premium straight pants, free size: any 3 for ₹1,575 (₹525 each) or any 4 for ₹2,000 (₹500 each).",
      "Choose from White, Off White, Black, Red, Maroon, Biscuit, Navy, Butter and Skin, in any mix (two of the same is fine).",
      "Just one or two? Each colour and each combo of 2 has its own listing.",
    ].join("\n"),
  }).where(eq(P.id, main.id));
  console.log(`= ${NAME} – Pick any 3 or 4 (${LYRA})`);

  // 3. A listing for each combo of 2 on the sheet.
  const cache = new Map<string, Buffer>();
  const img = async (url: string) => cache.get(url) ?? (cache.set(url, await readImage(url)), cache.get(url)!);
  for (const [i, [a, b]] of PAIRS.entries()) {
    const same = a === b;
    const slug = `${LYRA}-combo-${slugOf(a)}-${slugOf(b)}`;
    let p = await bySlug(slug);
    // Short enough for both colours to show on a phone's product card.
    const comboTitle = same ? `Lux Lyra Pant Combo – 2 × ${a}` : `Lux Lyra Pant Combo – ${a} + ${b}`;
    if (p && p.name !== comboTitle) { await db.update(P).set({ name: comboTitle }).where(eq(P.id, p.id)); p = { ...p, name: comboTitle }; }
    if (!p) {
      await copyListing(main, {
        name: comboTitle, slug, price: 114900, compareAtPrice: 145000, featured: false,
        createdAt: now - (i + 1) * 1000, option2Label: "Combo",
        shortDescription: same ? `Two Lux Lyra premium straight pants in ${a}, free size, for ₹1,149.` : `Two Lux Lyra premium straight pants, one ${a} and one ${b}, free size, for ₹1,149.`,
        description: [
          same ? `A combo of two Lux Lyra premium straight pants, both in ${a}. Free size.` : `A combo of two Lux Lyra premium straight pants: one in ${a} and one in ${b}. Free size.`,
          "₹1,149 for the two (₹725 each at MRP). Other combos, single colours and packs of 3 or 4 have their own listings.",
        ].join("\n"),
      });
      p = (await bySlug(slug))!;
      console.log(`+ ${p.name}`);
    }
    if (!(await db.select({ id: V.id }).from(V).where(eq(V.productId, p.id))).length) {
      const parts = same ? [{ variantId: single.get(a)!.variantId, qty: 2 }] : [{ variantId: single.get(a)!.variantId, qty: 1 }, { variantId: single.get(b)!.variantId, qty: 1 }];
      await db.insert(V).values({ id: newId(), productId: p.id, sku: `LUX-LYRA-C2-${code(a)}-${code(b)}`, option1: "Free size", option2: comboName([a, b]), stock: 0, active: true, sortOrder: 0, parts });
    }
    if (!(await images(p.id)).length) {
      const cover = await saveImage(await comboCover(await img(single.get(a)!.cover), await img(single.get(b)!.cover), a, b));
      const pa = await images(single.get(a)!.productId), pb = await images(single.get(b)!.productId);
      const more = same ? pa.slice(0, 4) : [...pa.slice(0, 2), ...pb.slice(0, 2)];
      await addImages(p.id, [{ url: cover, alt: `${p.name}` }, ...more.map((m) => ({ url: m.url, alt: m.alt ?? p!.name }))]);
      console.log(`  photos for ${a} + ${b}`);
    }
  }
}

/* ---------------- Packs of 4 on their own ---------------- */
const SPLITS = [
  { slug: "dollar-bigboss-brief-frenchie", keep: 2 },
  { slug: "dollar-bigboss-long-trunk-h-shape", keep: 2 },
  { slug: "dollar-bigboss-vest-white-lining", keep: 2 },
  { slug: "dollar-leher-vest-white-plain", keep: 2 },
  { slug: "lux-nitro-ankle-seamless-cotton-socks", keep: 3 },
];
const textFor = (s: string | null, n: number) => s
  ?.replace(/sold in packs of \d+ or \d+\. The pack of \d+ costs less per (piece|pair)\./, `sold in a pack of ${n}.`)
  .replace(/packs? of \d+ or \d+/g, `pack of ${n}`) ?? null;
const lowest = (vs: { price: number | null; mrp: number | null }[], fallback: number) => {
  const v = vs.reduce((a, x) => ((x.price ?? fallback) < (a.price ?? fallback) ? x : a));
  return { price: v.price ?? fallback, mrp: v.mrp ?? null };
};

async function splitPacks() {
  for (const { slug, keep } of SPLITS) {
    const p = await bySlug(slug);
    if (!p) { console.log(`${slug}: not found`); continue; }
    const base = p.name.replace(/\s+–\s+Pack of \d+$/, "");
    const fourSlug = `${slug}-pack-of-4`;
    let four = await bySlug(fourSlug);
    const moving = await db.select().from(V).where(and(eq(V.productId, p.id), eq(V.option2, "Pack of 4")));
    if (!four && moving.length) {
      const l = lowest(moving, p.price);
      await copyListing(p, { name: `${base} – Pack of 4`, slug: fourSlug, price: l.price, compareAtPrice: l.mrp, createdAt: p.createdAt + 1, shortDescription: textFor(p.shortDescription, 4), description: textFor(p.description, 4) });
      four = (await bySlug(fourSlug))!;
      await addImages(four.id, (await images(p.id)).map((im) => ({ url: im.url, alt: `${base}, pack of 4` })));
      console.log(`+ ${four.name}`);
    }
    if (four && moving.length) {
      for (const v of moving) await db.update(V).set({ productId: four.id, sku: v.sku?.replace("PACKOF", "P4") ?? null }).where(eq(V.id, v.id));
      console.log(`  moved ${moving.length} pack-of-4 option(s)`);
    }
    const rest = await db.select().from(V).where(and(eq(V.productId, p.id), eq(V.active, true)));
    for (const v of rest) if (v.sku?.includes("PACKOF")) await db.update(V).set({ sku: v.sku.replace("PACKOF", `P${keep}`) }).where(eq(V.id, v.id));
    const l = rest.length ? lowest(rest, p.price) : { price: p.price, mrp: p.compareAtPrice };
    await db.update(P).set({ name: `${base} – Pack of ${keep}`, price: l.price, compareAtPrice: l.mrp, shortDescription: textFor(p.shortDescription, keep), description: textFor(p.description, keep), updatedAt: now }).where(eq(P.id, p.id));
    console.log(`= ${base} – Pack of ${keep}`);
  }
}

// The Lux brand's logo was the Lux Inferno (thermals) logo, which showed on Lyra pants and socks too: Lux shows by name.
await db.update(schema.brands).set({ logo: null, tagline: "Thermals, innerwear, socks and Lyra pants", updatedAt: now }).where(eq(schema.brands.slug, "lux"));
await db.update(schema.brands).set({ tagline: "Thermals, innerwear and socks", updatedAt: now }).where(eq(schema.brands.slug, "dollar"));
await lyra();
await splitPacks();
// Check: every combo is made only of options that exist.
const linked = (await db.select().from(V)).filter((v) => partsOf(v).length);
const want = linked.flatMap((v) => partsOf(v).map((x) => x.variantId));
const ids = new Set(want.length ? (await db.select({ id: V.id }).from(V).where(and(inArray(V.id, want), eq(V.active, true)))).map((r) => r.id) : []);
const broken = linked.filter((v) => partsOf(v).some((x) => !ids.has(x.variantId)));
console.log(broken.length ? `✗ ${broken.length} combo option(s) point at missing colours` : `✓ ${linked.length} combo options, all linked`);
process.exit(0);
