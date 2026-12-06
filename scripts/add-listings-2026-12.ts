/**
 * The owner's listing sheet of 6 Dec 2026 (Online_listing_sheet.xlsx): new categories and 12 listings.
 * Everything goes in as a DRAFT with stock 0 and no photos: the owner adds photos, sizes and stock in
 * admin and publishes. Prices in the sheet are per piece; a pack costs pieces × that price, and its MRP
 * is pieces × the piece MRP. Safe to run twice: anything that already exists (by slug) is left alone.
 *
 *   npx tsx scripts/add-listings-2026-12.ts            (local database from .env)
 *   DATABASE_URL=… DATABASE_AUTH_TOKEN=… npx tsx …     (live)
 */
import "dotenv/config";
import { eq } from "drizzle-orm";
import { db, schema } from "../src/db";
import { newId } from "../src/lib/utils";
import { colourHex } from "../src/lib/listing-presets";

const rs = (n: number) => n * 100; // rupees → paise
const log: string[] = [];

async function brandId(slug: string) {
  const [b] = await db.select().from(schema.brands).where(eq(schema.brands.slug, slug));
  if (!b) throw new Error(`Brand ${slug} is missing`);
  return b.id;
}

type CatSpec = { slug: string; name: string; tagline?: string; audience?: string | null; parent?: string; sizes?: string[]; sortOrder: number; reuse?: boolean };
async function category(c: CatSpec) {
  const parentId = c.parent ? (await db.select().from(schema.categories).where(eq(schema.categories.slug, c.parent)))[0]?.id ?? null : null;
  const [have] = await db.select().from(schema.categories).where(eq(schema.categories.slug, c.slug));
  if (have) {
    // Only the hidden categories we deliberately bring back (Men's Vests → Vests, Socks) are changed.
    if (c.reuse && !have.active) {
      await db.update(schema.categories).set({ name: c.name, tagline: c.tagline ?? have.tagline, audience: c.audience ?? null, parentId, sizes: c.sizes ?? have.sizes, sortOrder: c.sortOrder, active: true, updatedAt: Date.now() }).where(eq(schema.categories.id, have.id));
      log.push(`category ${c.name}: brought back (was hidden)`);
    } else log.push(`category ${c.name}: already there, unchanged`);
    return have.id;
  }
  const id = newId();
  await db.insert(schema.categories).values({ id, slug: c.slug, name: c.name, tagline: c.tagline ?? null, audience: c.audience ?? null, parentId, sizes: c.sizes ?? [], sortOrder: c.sortOrder, active: true });
  log.push(`category ${c.name}: created`);
  return id;
}

type V = { size: string; option: string; price: number; mrp: number; hex?: string | null };
type ListingSpec = {
  slug: string; name: string; cat: string; brand: string | null; short: string; description: string;
  option1Label?: string; option2Label: string; variants: V[]; hsn: string | null; tags?: string[];
  packs?: { pieces: number; price: number }[]; piecePrice?: number; pieceMrp?: number; featured?: boolean; skuStem: string;
};
async function listing(l: ListingSpec) {
  const [have] = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, l.slug));
  if (have) { log.push(`listing ${l.name}: already there, unchanged`); return; }
  const [cat] = await db.select().from(schema.categories).where(eq(schema.categories.slug, l.cat));
  if (!cat) throw new Error(`Category ${l.cat} is missing`);
  const cheapest = l.variants.reduce((a, v) => (v.price < a.price ? v : a), l.variants[0]);
  const id = newId();
  await db.insert(schema.products).values({
    id, slug: l.slug, name: l.name, categoryId: cat.id, brandId: l.brand ? await brandId(l.brand) : null, status: "draft",
    shortDescription: l.short, description: l.description,
    // A make-your-own pack listing's price is one piece; otherwise the cheapest option ("from ₹…").
    price: rs(l.piecePrice ?? cheapest.price), compareAtPrice: rs(l.pieceMrp ?? cheapest.mrp),
    tags: l.tags ?? [], featured: Boolean(l.featured), option1Label: l.option1Label ?? "Size", option2Label: l.option2Label,
    deliveryMode: "free", deliveryCharge: 0, hsnCode: l.hsn, packs: (l.packs ?? []).map((k) => ({ pieces: k.pieces, price: rs(k.price) })), minPieces: 1,
  });
  let order = 0;
  for (const v of l.variants) {
    const sizeCode = v.size.replace(/[^A-Za-z0-9.]/g, "").replace(/\./g, "_").slice(0, 6) || "FS";
    const optCode = v.option.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 6);
    await db.insert(schema.variants).values({
      id: newId(), productId: id, sku: `${l.skuStem}-${optCode}-${sizeCode}`.toUpperCase(),
      option1: v.size, option2: v.option, colorHex: v.hex ?? null,
      // Make-your-own pack colours use the listing's piece price; everything else carries its own.
      price: l.piecePrice ? null : rs(v.price), mrp: l.piecePrice ? null : rs(v.mrp), stock: 0, sortOrder: order++,
    });
  }
  log.push(`listing ${l.name}: created as a draft (${l.variants.length} options)`);
}

/** Pack options for each size from per-piece prices: { "85 cm": [mrp, price] } × pack sizes. */
function packsBySize(perPiece: Record<string, [number, number]>, packs: number[]): V[] {
  return packs.flatMap((n) => Object.entries(perPiece).map(([size, [mrp, sp]]) => ({ size, option: `Pack of ${n}`, price: sp * n, mrp: mrp * n })));
}
/** Pack-of-2 and pack-of-4 per-piece prices differ in the sheet, so each comes from its own table. */
function innerwear(two: Record<string, [number, number]>, four: Record<string, [number, number]>): V[] {
  return [...packsBySize(two, [2]), ...packsBySize(four, [4])];
}
const cm = (rows: [number, number, number][]) => Object.fromEntries(rows.map(([s, mrp, sp]) => [`${s} cm`, [mrp, sp]])) as Record<string, [number, number]>;
const ADULT_CM = ["80 cm", "85 cm", "90 cm", "95 cm", "100 cm"];
const NIGHT = ["1–1.5 Y", "1.5–2 Y", "2–3 Y", "3–4 Y", "4–5 Y", "5–6 Y", "6–7 Y", "7–8 Y", "8–9 Y"];

// ---- Categories -----------------------------------------------------------------------------------
await category({ slug: "mens-innerwear", name: "Men's Innerwear", tagline: "Briefs, trunks and vests in value packs", audience: "men", sizes: ADULT_CM, sortOrder: 2 });
await category({ slug: "mens-briefs", name: "Briefs", parent: "mens-innerwear", sortOrder: 10 });
await category({ slug: "mens-trunks", name: "Trunks", parent: "mens-innerwear", sortOrder: 20 });
await category({ slug: "mens-vests", name: "Vests", parent: "mens-innerwear", sortOrder: 30, reuse: true });
await category({ slug: "socks", name: "Socks", tagline: "Cotton socks in packs, assorted colours", audience: "men,women", sizes: ["Free size"], sortOrder: 7, reuse: true });
await category({ slug: "ankle-socks", name: "Ankle socks", parent: "socks", sortOrder: 10 });
await category({ slug: "long-socks", name: "Long socks", parent: "socks", sortOrder: 20 });
await category({ slug: "handkerchiefs", name: "Handkerchiefs", tagline: "Cotton hankies, pack of 6", audience: "men", sizes: ["Free size"], sortOrder: 4 });
await category({ slug: "womens-pants-leggings", name: "Women's Pants & Leggings", tagline: "Pick your colours, the more you take the less each costs", audience: "women", sortOrder: 5 });
await category({ slug: "kids-nightwear", name: "Kids' Nightwear", tagline: "Soft cotton night suits", audience: "kids", sizes: NIGHT, sortOrder: 6 });

// ---- Men's Innerwear ------------------------------------------------------------------------------
await listing({
  slug: "dollar-bigboss-brief-frenchie", name: "Dollar Bigboss Brief (Frenchie)", cat: "mens-briefs", brand: "dollar", skuStem: "DOL-BBBRF", hsn: "6107",
  option2Label: "Pack", short: "Dollar Bigboss Frenchie briefs in a pack of 2 or 4. Pick your waist size in cm.",
  description: "Dollar Bigboss Frenchie briefs, sold in packs of 2 or 4. The pack of 4 costs less per piece.\nSizes are waist in cm.",
  variants: innerwear(cm([[85, 131, 120], [90, 131, 120], [95, 143, 130], [100, 143, 130]]), cm([[85, 131, 100], [90, 131, 100], [95, 143, 120], [100, 143, 120]])),
});
await listing({
  slug: "dollar-bigboss-trunk-h-shape", name: "Dollar Bigboss Trunk (H-Shape)", cat: "mens-trunks", brand: "dollar", skuStem: "DOL-BBTRK", hsn: "6107",
  option2Label: "Pack", short: "Dollar Bigboss H-shape trunks in a pack of 2 or 4. Pick your waist size in cm.",
  description: "Dollar Bigboss H-shape trunks, sold in packs of 2 or 4. The pack of 4 costs less per piece.\nSizes are waist in cm.",
  variants: innerwear(cm([[80, 163, 140], [85, 163, 140], [90, 163, 140], [95, 183, 160], [100, 183, 160]]), cm([[80, 163, 120], [85, 163, 120], [90, 163, 120], [95, 183, 140], [100, 183, 140]])),
});
await listing({
  slug: "dollar-bigboss-vest-white-lining", name: "Dollar Bigboss Vest, White with Lining", cat: "mens-vests", brand: "dollar", skuStem: "DOL-BBVST", hsn: "6109",
  option2Label: "Pack", short: "Dollar Bigboss white vests with lining, in a pack of 2 or 4. Pick your chest size in cm.",
  description: "Dollar Bigboss white vests with lining, sold in packs of 2 or 4. The pack of 4 costs less per piece.\nSizes are chest in cm.",
  variants: innerwear(cm([[80, 155, 130], [85, 155, 130], [90, 155, 130], [95, 175, 140], [100, 175, 140]]), cm([[80, 155, 120], [85, 155, 120], [90, 155, 120], [95, 175, 130], [100, 175, 130]])),
});
await listing({
  slug: "dollar-leher-vest-white-plain", name: "Dollar Leher Vest, White Plain", cat: "mens-vests", brand: "dollar", skuStem: "DOL-LHVST", hsn: "6109",
  option2Label: "Pack", short: "Dollar Leher plain white vests in a pack of 2 or 4. Pick your chest size in cm.",
  description: "Dollar Leher plain white vests, sold in packs of 2 or 4. The pack of 4 costs less per piece.\nSizes are chest in cm.",
  variants: innerwear(cm([[80, 98, 90], [85, 98, 90], [90, 98, 90], [95, 118, 110], [100, 118, 110]]), cm([[80, 98, 80], [85, 98, 80], [90, 98, 80], [95, 118, 95], [100, 118, 95]])),
});

// ---- Socks (Men and Women) ------------------------------------------------------------------------
await listing({
  slug: "lux-nitro-ankle-seamless-cotton-socks", name: "Lux Nitro Ankle Seamless Cotton Socks", cat: "ankle-socks", brand: "lux", skuStem: "LUX-NTRANK", hsn: "6115",
  option2Label: "Pack", short: "Lux Nitro seamless cotton ankle socks in assorted colours, pack of 3 or 4.",
  description: "Lux Nitro seamless cotton ankle socks. Colours are assorted: each pack has a mix.\nSold in packs of 3 or 4. The pack of 4 costs less per pair.",
  variants: [{ size: "Free size", option: "Pack of 3", price: 85 * 3, mrp: 98 * 3 }, { size: "Free size", option: "Pack of 4", price: 80 * 4, mrp: 98 * 4 }],
});
await listing({
  slug: "lux-long-cotton-socks", name: "Lux Long Cotton Socks", cat: "long-socks", brand: "lux", skuStem: "LUX-LNGSK", hsn: "6115",
  option2Label: "Pack", short: "Lux long cotton socks in assorted colours, pack of 4.",
  description: "Lux long cotton socks. Colours are assorted: each pack has a mix.\nSold in a pack of 4.",
  variants: [{ size: "Free size", option: "Pack of 4", price: 80 * 4, mrp: 91 * 4 }],
});
await listing({
  slug: "dollar-long-cotton-socks", name: "Dollar Long Cotton Socks", cat: "long-socks", brand: "dollar", skuStem: "DOL-LNGSK", hsn: "6115",
  option2Label: "Pack", short: "Dollar long cotton socks in assorted colours, pack of 4.",
  description: "Dollar long cotton socks. Colours are assorted: each pack has a mix.\nSold in a pack of 4.",
  variants: [{ size: "Free size", option: "Pack of 4", price: 80 * 4, mrp: 90 * 4 }],
});

// ---- Handkerchiefs (Men) --------------------------------------------------------------------------
await listing({
  slug: "white-cotton-hanky-pack-of-6", name: "White Cotton Hanky", cat: "handkerchiefs", brand: null, skuStem: "HNK-WHT", hsn: "6213",
  option2Label: "Pack", short: "Plain white cotton handkerchiefs, pack of 6.",
  description: "White cotton handkerchiefs, sold in a pack of 6.",
  variants: [{ size: "Free size", option: "Pack of 6", price: 45 * 6, mrp: 51 * 6 }],
});
await listing({
  slug: "colour-cotton-hanky-pack-of-6", name: "Colour Cotton Hanky", cat: "handkerchiefs", brand: null, skuStem: "HNK-CLR", hsn: "6213",
  option2Label: "Pack", short: "Coloured cotton handkerchiefs, pack of 6.",
  description: "Coloured cotton handkerchiefs, sold in a pack of 6.",
  variants: [{ size: "Free size", option: "Pack of 6", price: 40 * 6, mrp: 45 * 6 }],
});

// ---- Women's Thermals (existing category) ---------------------------------------------------------
await listing({
  slug: "lux-inferno-women-thermal", name: "Lux Inferno Women Thermal", cat: "womens-thermals", brand: "lux", skuStem: "LUX-INFW", hsn: "6108",
  option2Label: "Piece", tags: ["winter"], short: "Lux Inferno women's thermal: top, bottom, or both as a set.",
  description: "Lux Inferno women's thermal wear. Buy the top, the bottom, or both as a set.",
  variants: [
    { size: "110 cm", option: "Top", price: 385, mrp: 606 },
    { size: "110 cm", option: "Bottom", price: 385, mrp: 598 },
  ], // The set (top + bottom, ₹770) is offered automatically, its stock following the top's and bottom's.
});

// ---- Kids' Nightwear ------------------------------------------------------------------------------
const night = (i: number) => (i < 3 ? [1000, 460] : i < 6 ? [1100, 500] : [1200, 600]);
await listing({
  slug: "kids-soft-cotton-night-suit", name: "Kids Soft Cotton Night Suit", cat: "kids-nightwear", brand: null, skuStem: "KID-NSUIT", hsn: null,
  option2Label: "Colour", tags: ["kids"], short: "Soft cotton night suit for kids, ages 1 to 9.",
  description: "Soft cotton night suit for kids. Sizes 1 to 9, by age (size 1 is 1–1.5 years, size 9 is 8–9 years).",
  variants: NIGHT.map((size, i) => ({ size, option: "Default", price: night(i)[1], mrp: night(i)[0] })),
});

// ---- Women's Pants & Leggings: created last and Featured, so it leads every list -------------------
const LYRA = ["White", "Off White", "Black", "Red", "Maroon", "Biscuit", "Navy", "Butter", "Skin"];
await listing({
  slug: "lux-lyra-premium-pant", name: "Lux Lyra Premium Pant", cat: "womens-pants-leggings", brand: "lux", skuStem: "LUX-LYRA", hsn: "6104", featured: true,
  option2Label: "Colour", short: "Lux Lyra premium pants in 9 colours. Buy 1, or make a pack of 2, 3 or 4 in any colours you like.",
  description: "Lux Lyra premium pants in 9 colours: White, Off White, Black, Red, Maroon, Biscuit, Navy, Butter and Skin.\nBuy one, or pick 2, 3 or 4 in any mix of colours (two of the same is fine): 2 for ₹1,149, 3 for ₹1,575 (₹525 each), 4 for ₹2,000 (₹500 each).",
  piecePrice: 599, pieceMrp: 725, packs: [{ pieces: 2, price: 1149 }, { pieces: 3, price: 1575 }, { pieces: 4, price: 2000 }],
  variants: LYRA.map((c) => ({ size: "Free size", option: c, price: 599, mrp: 725, hex: colourHex(c) })),
});

console.log(log.join("\n"));
process.exit(0);
