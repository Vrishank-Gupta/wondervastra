import { withLinkedStock } from "./linked-stock";
import { readyPackPieces } from "./combos";
import { cheapestSet, isBottom, isSetName, isTop, parseChoice } from "./sets";
import { sizeKey } from "./utils";
import { cache } from "react";
import { memo } from "./memo";
import { parseCombo } from "./combos";
import { searchMatch } from "./search";
import { colourHex } from "./listing-presets";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { bestSalePrice, isLive, isOpenEnded, type OfferRule, type SaleRule } from "./pricing";

const { products, productImages, variants, categories, brands, reviews, sales, cartOffers } = schema;

export type ProductCard = {
  /** Sold as top + bottom: price and MRP are for the set; piecePrice is the cheapest single piece. */
  setOf2?: boolean; piecePrice?: number | null; minPieces?: number;
  /** Ready-made pack options on sale ("Pack of 2", "Pack of 4"): their piece counts, smallest first. Empty for other listings. */
  readyPacks?: number[];
  /** Make-your-own packs: the smallest pack ("3 for ₹499"); when single pieces aren't sold, price and MRP are this pack's. */
  pack?: { pieces: number; price: number } | null;
  id: string; name: string; slug: string; shortDescription: string | null;
  categoryId: string; categoryName: string; categorySlug: string;
  /** Words shoppers may search by beyond the name: main category, who it's for (men / women / kids). */
  searchWords?: string;
  brandId: string | null; brandName: string | null; brandSlug: string | null; isHouse: boolean;
  images: { url: string; alt: string | null }[];
  price: number; mrp: number; discountPct: number; saleName: string | null; saleBadge: string | null; saleEndsAt: number | null;
  inStock: boolean; totalStock: number; lowStock: boolean; showStockCount: boolean;
  comingSoon: boolean; launchNote: string | null;
  freeDelivery: boolean; deliveryCharge: number; codAllowed: boolean;
  rating: number; ratingCount: number;
  colors: { name: string; hex: string | null }[]; sizes: string[];
  tags: string[]; featured: boolean; createdAt: number; updatedAt: number;
  singleVariantId: string | null;
};

/** Sales that actually discount something buyable right now. Others aren't advertised (no "Winter Sale" with nothing in it). */
export function salesWithItems<T extends { name: string }>(sales: T[], cards: { saleName: string | null; inStock: boolean }[]) {
  return sales.filter((s) => cards.some((c) => c.inStock && c.saleName === s.name));
}
export const getLiveSales = cache(async (): Promise<SaleRule[]> => {
  const now = Date.now();
  const [rows, cats] = await Promise.all([
    memo("sales", () => db.select().from(sales).where(eq(sales.active, true))),
    memo("category-tree", () => db.select({ id: categories.id, parentId: categories.parentId }).from(categories)),
  ]);
  // A sale on a main category covers its sub-categories too ("20% off Socks" includes Ankle socks).
  return (rows.filter((s) => isLive(s, now)) as SaleRule[]).map((s) => s.scope !== "category" ? s
    : { ...s, targetIds: [...new Set([...s.targetIds, ...cats.filter((c) => c.parentId && s.targetIds.includes(c.parentId)).map((c) => c.id)])] });
});
export const getLiveOffers = cache(async (): Promise<OfferRule[]> => {
  const now = Date.now();
  const rows = await memo("offers", () => db.select().from(cartOffers).where(eq(cartOffers.active, true)));
  return rows.filter((o) => isLive(o, now)) as OfferRule[];
});
export const getActiveCategories = cache(() => memo("categories", async () => {
  const cats = await db.select().from(categories).where(eq(categories.active, true)).orderBy(asc(categories.sortOrder), asc(categories.name));
  const counts = await db.select({ id: products.categoryId, n: sql<number>`count(*)`, onSale: sql<number>`sum(case when ${products.comingSoon} then 0 else 1 end)` })
    .from(products).where(eq(products.status, "active")).groupBy(products.categoryId);
  const map = new Map(counts.map((c) => [c.id, c]));
  // A main range counts its sub-ranges' listings too ("Socks" shows while its listings sit in "Ankle socks").
  // A sub-range whose main range is hidden is hidden with it.
  const visibleIds = new Set(cats.map((c) => c.id));
  const own = (id: string) => ({ n: Number(map.get(id)?.n ?? 0), onSale: Number(map.get(id)?.onSale ?? 0) });
  const withKids = (c: (typeof cats)[number]) => {
    const kids = cats.filter((k) => k.parentId === c.id);
    return [c, ...kids].reduce((a, x) => ({ n: a.n + own(x.id).n, onSale: a.onSale + own(x.id).onSale }), { n: 0, onSale: 0 });
  };
  // A category with no live listings never appears, so the store can't look half-empty, unless the seller
  // ticked "Show as Coming soon" (a range launching next). One whose listings are all "Coming soon" also shows
  // as launching. Either way it sorts after the ones you can buy today, and becomes normal once something is on sale.
  return cats
    .filter((c) => !c.parentId || visibleIds.has(c.parentId))
    .map((c) => {
      const t = c.parentId ? own(c.id) : withKids(c);
      return { ...c, parentId: c.parentId && visibleIds.has(c.parentId) ? c.parentId : null, audience: audienceOf(c, cats), productCount: t.n, buyableCount: t.onSale };
    })
    .filter((c) => c.productCount > 0 || c.comingSoon)
    .map((c) => ({ ...c, comingSoon: c.buyableCount === 0 }))
    .sort((a, b) => Number(a.comingSoon) - Number(b.comingSoon));
}));

/** "men", "women", "kids", "all", or several groups joined by commas ("men,women"); see whoSet in lib/ranges. */
export type Audience = "men" | "women" | "kids" | "all" | (string & {});
export const AUDIENCES: { key: Exclude<Audience, "all">; label: string }[] = [{ key: "men", label: "Men" }, { key: "women", label: "Women" }, { key: "kids", label: "Kids" }];
/** Who a range is for: what the seller chose, else its main range's, else guessed from the name ("Women's Leggings" → women). */
export function audienceOf(c: { name: string; audience?: string | null; parentId?: string | null }, all: { id: string; name: string; audience?: string | null }[] = []): Audience {
  if (c.audience) return c.audience as Audience;
  const parent = c.parentId ? all.find((x) => x.id === c.parentId) : null;
  if (parent?.audience) return parent.audience as Audience;
  const n = `${parent?.name ?? ""} ${c.name}`.toLowerCase();
  if (/\b(kid|kids|child|children|baby|boys?|girls?|infant|toddler)\b|kids'/.test(n)) return "kids";
  if (/\b(women|woman|ladies|lady|her)\b|women's/.test(n)) return "women";
  if (/\b(men|man|gents|him)\b|men's/.test(n)) return "men";
  return "all";
}
/** Categories for the listing form: grouped (parent), with the sizes and audience each one uses. */
export function formCategories(cats: { id: string; name: string; parentId: string | null; sizes: string[]; audience: string | null; active: boolean; sortOrder: number }[], keepId?: string) {
  const live = cats.filter((c) => c.active || c.id === keepId);
  return live.map((c) => ({
    id: c.id, name: c.name, parentId: c.parentId && live.some((x) => x.id === c.parentId) ? c.parentId : null,
    sizes: rangeSizes(c, cats), audience: audienceOf(c, cats),
  }));
}
export type FormCategory = ReturnType<typeof formCategories>[number];
/** The sizes a range offers on the listing form: its own, else its main range's. */
export function rangeSizes(c: { sizes?: string[] | null; parentId?: string | null }, all: { id: string; sizes?: string[] | null }[]) {
  if (c.sizes?.length) return c.sizes;
  return all.find((x) => x.id === c.parentId)?.sizes ?? [];
}

/** Visible brands that have live listings, in the seller's display order. */
export const getActiveBrands = cache(() => memo("brands", async () => {
  const rows = await db.select().from(brands).where(eq(brands.active, true)).orderBy(asc(brands.sortOrder), asc(brands.name));
  const counts = await db.select({ id: products.brandId, n: sql<number>`count(*)` }).from(products).where(eq(products.status, "active")).groupBy(products.brandId);
  const map = new Map(counts.map((c) => [c.id, Number(c.n)]));
  return rows.map((b) => ({ ...b, productCount: map.get(b.id) ?? 0 })).filter((b) => b.productCount > 0);
}));

export const getAllCards = cache((): Promise<ProductCard[]> => memo("cards", async () => {
  const rows = await db.select().from(products).where(eq(products.status, "active")).orderBy(desc(products.featured), desc(products.createdAt));
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const [imgs, vars, cats, brandRows, liveSales, ratings] = await Promise.all([
    db.select().from(productImages).where(inArray(productImages.productId, ids)).orderBy(asc(productImages.sortOrder)),
    // Combos take their stock from the single colours they're made of.
    db.select().from(variants).where(and(inArray(variants.productId, ids), eq(variants.active, true))).orderBy(asc(variants.sortOrder)).then((r) => withLinkedStock(r)),
    db.select().from(categories),
    db.select().from(brands),
    getLiveSales(),
    db.select({ id: reviews.productId, avg: sql<number>`avg(${reviews.rating})`, n: sql<number>`count(*)` }).from(reviews).where(eq(reviews.status, "approved")).groupBy(reviews.productId),
  ]);
  const now = Date.now();
  // Swatch colours by name, from the options that have one (the single Lyra colours), for combos named by colour.
  const hexByName = new Map<string, string>();
  for (const v of vars) if (v.colorHex && v.option2 !== "Default" && !hexByName.has(v.option2.toLowerCase())) hexByName.set(v.option2.toLowerCase(), v.colorHex);
  return rows.flatMap((p) => {
    const cat = cats.find((c) => c.id === p.categoryId);
    if (!cat || !cat.active) return [];
    // A sub-category is hidden with its main category.
    if (cat.parentId && cats.find((c) => c.id === cat.parentId)?.active === false) return [];
    // A hidden brand hides its listings too, the same way a hidden category does.
    const brand = p.brandId ? brandRows.find((b) => b.id === p.brandId) ?? null : null;
    if (brand && !brand.active) return [];
    const vs = vars.filter((v) => v.productId === p.id);
    // The card shows the cheapest size, with that size's own MRP.
    const cheapest = vs.length ? vs.reduce((a, v) => ((v.price ?? p.price) < (a.price ?? p.price) ? v : a)) : null;
    const base = cheapest ? cheapest.price ?? p.price : p.price;
    const { price, sale } = bestSalePrice(base, p.id, p.categoryId, liveSales, now, p.brandId, cheapest?.minPrice);
    let mrp = Math.max(cheapest?.mrp ?? p.compareAtPrice ?? 0, base);
    // Sold as top + bottom: the card shows the set, as the product page does, with the single-piece price beside it.
    const set = cheapestSet(vs.map((v) => {
      const b = v.price ?? p.price;
      return { option1: v.option1, option2: v.option2, price: bestSalePrice(b, p.id, p.categoryId, liveSales, now, p.brandId, v.minPrice).price, mrp: Math.max(v.mrp ?? p.compareAtPrice ?? 0, b), stock: p.forceOutOfStock || p.comingSoon ? 0 : v.stock };
    }));
    let cardPrice = price;
    if (set) { cardPrice = set.price; mrp = set.mrp; }
    // Make-your-own packs: the smallest pack, at most what its pieces cost one by one.
    const small = p.packs?.length ? [...p.packs].sort((a, b) => a.pieces - b.pieces)[0] : null;
    const pack = small ? { pieces: small.pieces, price: Math.min(small.price, small.pieces * price) } : null;
    if (pack && p.minPieces > 1) { mrp = Math.max(mrp * pack.pieces, pack.price); cardPrice = pack.price; }
    const totalStock = p.forceOutOfStock || p.comingSoon ? 0 : vs.reduce((a, v) => a + Math.max(0, v.stock), 0);
    const r = ratings.find((x) => x.id === p.id);
    const colors = new Map<string, string | null>();
    // Only real colours get dots on the card; text options such as Top / Bottom don't.
    // A piece named with its colour ("Top (Black)") shows one dot for that colour, not one per piece.
    vs.forEach((v) => { if (v.option2 !== "Default" && v.colorHex) { const pc = parseChoice(v.option2); colors.set(isTop(v.option2) || isBottom(v.option2) || isSetName(v.option2) ? pc.colour ?? "" : v.option2, v.colorHex); } });
    // A combo ("Pack of 2: White + Black") is in each of its colours, so it shows their dots and a colour filter finds it.
    vs.forEach((v) => { const c = parseCombo(v.option2); if (c && c.colours.length) c.colours.forEach((name) => colors.set(name, hexByName.get(name.toLowerCase()) ?? colourHex(name))); });
    colors.delete("");
    return [{
      id: p.id, name: p.name, slug: p.slug, shortDescription: p.shortDescription,
      categoryId: p.categoryId, categoryName: cat.name, categorySlug: cat.slug,
      searchWords: (() => { const parent = cat.parentId ? cats.find((c) => c.id === cat.parentId) : null; const who = cat.audience ?? parent?.audience ?? ""; return [parent?.name, who.replace(/,/g, " ").replace("all", "men women kids"), /kid/.test(who) ? "kids children" : ""].filter(Boolean).join(" "); })(),
      brandId: brand?.id ?? null, brandName: brand?.name ?? null, brandSlug: brand?.slug ?? null, isHouse: brand?.isHouse ?? false,
      images: imgs.filter((i) => i.productId === p.id).map((i) => ({ url: i.url, alt: i.alt })),
      price: cardPrice, mrp, discountPct: mrp > cardPrice ? Math.round(((mrp - cardPrice) / mrp) * 100) : 0,
      setOf2: Boolean(set), piecePrice: set ? set.piece : null, minPieces: p.minPieces, pack,
      readyPacks: [...new Set(vs.map((v) => readyPackPieces(v.option2)).filter((n): n is number => n != null))].sort((a, b) => a - b),
      saleName: sale?.name ?? null, saleBadge: sale?.badge ?? null, saleEndsAt: sale && !isOpenEnded(sale.endsAt) ? sale.endsAt : null,
      inStock: totalStock > 0, totalStock, lowStock: totalStock > 0 && totalStock <= p.lowStockThreshold, showStockCount: p.showStockCount,
      comingSoon: p.comingSoon, launchNote: p.launchNote,
      freeDelivery: p.deliveryMode === "free", deliveryCharge: p.deliveryMode === "free" ? 0 : p.deliveryCharge, codAllowed: p.codAllowed,
      rating: r ? Number(r.avg) : 0, ratingCount: r ? Number(r.n) : 0,
      colors: [...colors].map(([name, hex]) => ({ name, hex })),
      sizes: [...new Set(vs.map((v) => v.option1))],
      tags: p.tags, featured: p.featured, createdAt: p.createdAt, updatedAt: p.updatedAt,
      // Quick "add to cart" from the card only for a one-option listing sold one at a time.
      singleVariantId: vs.length === 1 && !pack && p.minPieces <= 1 ? vs[0].id : null,
    }];
  });
}));

export type Filters = {
  q?: string; category?: string; brand?: string; collection?: string; sort?: string; color?: string; size?: string;
  /** Shop all: take turns between categories, so no range is buried 70 items down. */
  mix?: boolean;
  min?: number; max?: number; onSale?: boolean; inStock?: boolean; freeDelivery?: boolean;
};

export function applyFilters(cards: ProductCard[], f: Filters) {
  let out = cards;
  if (f.category) out = out.filter((c) => c.categorySlug === f.category);
  if (f.brand) {
    const wanted = f.brand.split(",");
    out = out.filter((c) => c.brandSlug != null && wanted.includes(c.brandSlug));
  }
  if (f.collection) out = out.filter((c) => c.tags.includes(f.collection!));
  if (f.q) {
    out = out
      .map((c) => {
        const hay = [c.brandName, c.name, c.categoryName, c.searchWords, c.shortDescription, ...c.tags, ...c.colors.map((x) => x.name)].join(" ");
        return { c, ...searchMatch(f.q!, hay, `${c.brandName ?? ""} ${c.name} ${c.categoryName}`) };
      })
      .filter((x) => x.matches)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.c);
  }
  if (f.color) out = out.filter((c) => c.colors.some((x) => x.name === f.color));
  if (f.size) out = out.filter((c) => c.sizes.some((s) => s === f.size || sizeKey(s) === f.size));
  if (f.min != null) out = out.filter((c) => c.price >= f.min!);
  if (f.max != null) out = out.filter((c) => c.price <= f.max!);
  if (f.onSale) out = out.filter((c) => c.discountPct > 0);
  if (f.inStock) out = out.filter((c) => c.inStock);
  if (f.freeDelivery) out = out.filter((c) => c.freeDelivery);
  const sorted = [...out];
  switch (f.sort) {
    case "price_asc": sorted.sort((a, b) => a.price - b.price); break;
    case "price_desc": sorted.sort((a, b) => b.price - a.price); break;
    case "new": sorted.sort((a, b) => b.createdAt - a.createdAt); break;
    case "discount": sorted.sort((a, b) => b.discountPct - a.discountPct); break;
    case "rating": sorted.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount); break;
  }
  // Buyable items lead; then sold out; coming-soon items last. All stay visible so Notify me works.
  const rank = (c: ProductCard) => (c.inStock ? 0 : c.comingSoon ? 2 : 1);
  // Unless the shopper picked an order, single items come before combos and packs (the owner's listing sheet).
  const combo = (c: ProductCard) => (!f.sort && (c.pack || c.readyPacks?.length) ? 1 : 0);
  const ranked = sorted.sort((a, b) => rank(a) - rank(b) || combo(a) - combo(b));
  if (!f.mix || f.sort || f.q) return ranked;
  // Round-robin by category within each group (buyable, sold out, coming soon), keeping each category's own order.
  const out2: ProductCard[] = [];
  for (const r of [0, 1, 2]) {
    const lists = new Map<string, ProductCard[]>();
    for (const c of ranked) if (rank(c) === r) (lists.get(c.categoryId) ?? lists.set(c.categoryId, []).get(c.categoryId)!).push(c);
    const qs = [...lists.values()];
    while (qs.some((l) => l.length)) for (const l of qs) { const c = l.shift(); if (c) out2.push(c); }
  }
  return out2;
}

export const getProductBySlug = cache(async (slug: string) => {
  const [p] = await db.select().from(products).where(eq(products.slug, slug));
  if (!p || p.status !== "active") return null;
  const [images, vars, cat, approved, brand] = await Promise.all([
    db.select().from(productImages).where(eq(productImages.productId, p.id)).orderBy(asc(productImages.sortOrder)),
    db.select().from(variants).where(and(eq(variants.productId, p.id), eq(variants.active, true))).orderBy(asc(variants.sortOrder)).then((r) => withLinkedStock(r)),
    db.select().from(categories).where(eq(categories.id, p.categoryId)),
    db.select().from(reviews).where(and(eq(reviews.productId, p.id), eq(reviews.status, "approved"))).orderBy(desc(reviews.createdAt)).limit(30),
    p.brandId ? db.select().from(brands).where(eq(brands.id, p.brandId)) : Promise.resolve([]),
  ]);
  if (brand[0] && !brand[0].active) return null;
  const liveSales = await getLiveSales();
  return { product: p, images, variants: priceVariants(p, vars, liveSales, Date.now()), category: cat[0] ?? null, brand: brand[0] ?? null, reviews: approved };
});

type Sales = Awaited<ReturnType<typeof getLiveSales>>;
/** Options with the price a shopper pays now (live sales applied), as the product page shows them. */
function priceVariants(p: typeof products.$inferSelect, vars: (typeof variants.$inferSelect)[], liveSales: Sales, now: number) {
  return vars.map((v) => {
    const base = v.price ?? p.price;
    const { price, sale } = bestSalePrice(base, p.id, p.categoryId, liveSales, now, p.brandId, v.minPrice);
    return {
      id: v.id, option1: v.option1, option2: v.option2, colorHex: v.colorHex, sku: v.sku,
      stock: p.forceOutOfStock || p.comingSoon ? 0 : Math.max(0, v.stock),
      price, mrp: Math.max(v.mrp ?? p.compareAtPrice ?? 0, base),
      saleName: sale?.name ?? null, saleEndsAt: sale && !isOpenEnded(sale.endsAt) ? sale.endsAt : null,
    };
  });
}

/**
 * Every live listing as getProductBySlug gives it (without reviews), loaded in a few queries instead of a few
 * per listing. For pages that describe the whole catalogue: category intros, guides, feeds, AI summaries.
 */
export const getProductsBulk = cache(() => memo("bulk", async () => {
  const rows = await db.select().from(products).where(eq(products.status, "active"));
  if (!rows.length) return new Map<string, NonNullable<Awaited<ReturnType<typeof getProductBySlug>>>>();
  const ids = rows.map((r) => r.id);
  const [imgs, vars, cats, brandRows, liveSales] = await Promise.all([
    db.select().from(productImages).where(inArray(productImages.productId, ids)).orderBy(asc(productImages.sortOrder)),
    db.select().from(variants).where(and(inArray(variants.productId, ids), eq(variants.active, true))).orderBy(asc(variants.sortOrder)).then((r) => withLinkedStock(r)),
    db.select().from(categories),
    db.select().from(brands),
    getLiveSales(),
  ]);
  const now = Date.now();
  const out = new Map<string, NonNullable<Awaited<ReturnType<typeof getProductBySlug>>>>();
  for (const p of rows) {
    const brand = p.brandId ? brandRows.find((b) => b.id === p.brandId) ?? null : null;
    if (brand && !brand.active) continue;
    out.set(p.slug, {
      product: p, images: imgs.filter((i) => i.productId === p.id), variants: priceVariants(p, vars.filter((v) => v.productId === p.id), liveSales, now),
      // Same as a single listing: either can be missing (their types say otherwise there too).
      category: (cats.find((c) => c.id === p.categoryId) ?? null) as (typeof cats)[number], brand: brand as (typeof brandRows)[number], reviews: [],
    });
  }
  return out;
}));
