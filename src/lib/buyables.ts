/**
 * Everything a shopper can buy, as the product page offers it: single pieces (Top, Bottom) and sets
 * (a top with the bottom in the same size). Prices include live sales. Used by the Google Shopping feed
 * and the family pack builder, so both match the product page exactly.
 */
import { getAllCards, getProductBySlug, getProductsBulk } from "./catalog";
import { sizeKey, withBrand } from "./utils";
import { isSetName, pieceChoices } from "./sets";


export type Choice = {
  /** "Top", "Bottom" or "Set (Top + Bottom)", as on the product page. */
  pick: string;
  isSet: boolean;
  size: string;
  /** Cart lines: one variant for a piece, top and bottom for a set. */
  variantIds: string[];
  pieces: number;
  price: number; mrp: number; stock: number;
  sku: string | null;
};
export type Buyable = {
  id: string; slug: string; name: string; fullName: string; brand: string | null;
  categoryName: string; categorySlug: string; kids: boolean;
  description: string; images: string[];
  minPieces: number;
  sizes: string[];
  /** What the shopper picks, once each, in the product page's order. */
  picks: string[];
  /** The same, split into the piece (Set, Top, Bottom) and its colour. */
  options: { name: string; piece: string; colour: string | null }[];
  /** Make-your-own pack prices (smallest first); empty when sold one at a time. */
  packs: { pieces: number; price: number }[];
  choices: Choice[];
};

/** Every live listing, or just the one with `slug` (one product page shouldn't load the whole catalogue). */
export async function getBuyables(slug?: string): Promise<Buyable[]> {
  const cards = (await getAllCards()).filter((c) => !c.comingSoon && (!slug || c.slug === slug));
  const out: Buyable[] = [];
  // One listing: its own page data. All of them: loaded together (a query or two per listing adds up to seconds).
  const bulk = slug ? null : await getProductsBulk();
  for (const c of cards) {
    const d = bulk ? bulk.get(c.slug) : await getProductBySlug(c.slug);
    if (!d) continue;
    const { product: p, variants, images, brand } = d;
    const sizes = [...new Set(variants.map((v) => v.option1))];
    const kinds = [...new Set(variants.map((v) => v.option2))];
    // The same sets the product page offers: each top with the bottom of its colour.
    const setPairs = (pieceChoices(kinds) ?? []).filter((x) => x.set);
    const choices: Choice[] = [];
    for (const v of variants) {
      choices.push({ pick: v.option2, isSet: isSetName(v.option2), size: v.option1, variantIds: [v.id], pieces: 1, price: v.price, mrp: v.mrp, stock: v.stock, sku: v.sku });
    }
    for (const { name, set: [t, bottom] } of setPairs.map((x) => ({ name: x.name, set: x.set! }))) {
      {
        for (const s of sizes) {
          const a = variants.find((v) => v.option1 === s && v.option2 === t), b = variants.find((v) => v.option1 === s && v.option2 === bottom);
          if (!a || !b) continue;
          choices.push({ pick: name, isSet: true, size: s, variantIds: [a.id, b.id], pieces: 2, price: a.price + b.price, mrp: a.mrp + b.mrp, stock: Math.min(a.stock, b.stock), sku: a.sku && b.sku ? `${a.sku}+${b.sku}` : null });
        }
      }
    }
    // Each option once (an owner's "Set (Grey)" is both a variant and a set), as piece + colour.
    const seen = new Set<string>();
    const options = (pieceChoices(kinds) ?? kinds.map((n) => ({ name: n, base: n, colour: null })))
      .map((x) => ({ name: x.name, piece: x.base, colour: x.colour }))
      .filter((x) => { const k = `${x.piece}|${x.colour ?? ""}`.toLowerCase().replace(/\s+/g, " "); return !seen.has(k) && !!seen.add(k); });
    out.push({
      id: p.id, slug: p.slug, name: p.name, fullName: withBrand(p.name, brand?.name), brand: brand?.name ?? null,
      categoryName: c.categoryName, categorySlug: c.categorySlug,
      kids: /kid|child|boy|girl/i.test(c.categorySlug + " " + c.categoryName) || sizes.some((s) => /\d\s*Y\b/.test(s)),
      description: (p.shortDescription || p.description || "").replace(/\s+/g, " ").trim(),
      images: images.map((i) => i.url),
      minPieces: p.minPieces ?? 1,
      sizes, picks: options.map((o) => o.name), options, choices,
      packs: [...(p.packs ?? [])].sort((a, b) => a.pieces - b.pieces),
    });
  }
  return out;
}

export { sizeKey };
