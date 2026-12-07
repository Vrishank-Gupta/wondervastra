import { sizeKey } from "@/lib/utils";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { Suspense } from "react";
import { applyFilters, type Filters, type ProductCard } from "@/lib/catalog";
import { SIZE_SETS } from "@/lib/listing-presets";
import { ActiveFilters, DesktopFilters, MobileFilters, PendingDim, SortSelect, type FacetData } from "./filters";
import { ProductGrid } from "./product-grid";
import { EmptyLinks } from "./empty-links";
import { getCustomer } from "@/lib/auth";
import { db, schema } from "@/db";
import { eq } from "drizzle-orm";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function filtersFromParams(sp: SP): Filters {
  const num = (k: string) => { const n = Number(one(sp[k])); return one(sp[k]) && Number.isFinite(n) ? n : undefined; };
  return {
    q: one(sp.q)?.slice(0, 80), brand: one(sp.brand)?.slice(0, 200), collection: one(sp.collection), sort: one(sp.sort), color: one(sp.color), size: one(sp.size),
    min: num("min"), max: num("max"), onSale: one(sp.onSale) === "1", inStock: one(sp.inStock) === "1", freeDelivery: one(sp.freeDelivery) === "1",
  };
}
/** Filters a shopper set that should follow them to another range (Under ₹500, a brand, a size…). */
const CARRY = ["q", "min", "max", "brand", "color", "size", "onSale", "inStock", "freeDelivery", "sort"] as const;
/** Adds the shopper's filters to a link, so "Under ₹500" then Women shows women's items under ₹500. */
export function withFilters(href: string, sp: SP) {
  const keep = new URLSearchParams();
  for (const k of CARRY) { const v = one(sp[k]); if (v) keep.set(k, v); }
  const q = keep.toString();
  return q ? `${href}${href.includes("?") ? "&" : "?"}${q}` : href;
}
export function facetsFrom(cards: ProductCard[]): FacetData {
  const colors = new Map<string, string | null>();
  const sizes = new Set<string>();
  const brands = new Map<string, string>();
  cards.forEach((c) => { if (c.brandSlug && c.brandName) brands.set(c.brandSlug, c.brandName); });
  cards.forEach((c) => { c.colors.forEach((x) => colors.set(x.name, x.hex)); c.sizes.forEach((s) => sizes.add(sizeKey(s))); });
  // Sizes in natural order: baby months, then kids' years, then adult sizes; anything custom at the end.
  const order = [...SIZE_SETS.baby, ...SIZE_SETS.kids, ...SIZE_SETS.men, ...SIZE_SETS.women, ...SIZE_SETS.free] as string[];
  const ADULT = ["XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL", "4XL"];
  // Kids' ages youngest first (months before years), then adult sizes S → XXL, then anything else.
  const rank = (s: string) => {
    const age = s.match(/^(\d+)/); if (age) return 1000 + Number(age[1]) * (/\bM\b/.test(s) ? 1 : 12) + (s.match(/[–-](\d+)/) ? Number(s.match(/[–-](\d+)/)![1]) / 100 : 0);
    const a = ADULT.indexOf(s); if (a >= 0) return 5000 + a;
    const i = order.indexOf(s); return i >= 0 ? 8000 + i : 9000;
  };
  return { brands: [...brands].map(([slug, name]) => ({ slug, name })).sort((a, b) => a.name.localeCompare(b.name)), colors: [...colors].map(([name, hex]) => ({ name, hex })), sizes: [...sizes].sort((a, b) => rank(a) - rank(b)), maxPrice: Math.max(0, ...cards.map((c) => c.price)) };
}
export async function wishedIds() {
  const c = await getCustomer();
  if (!c) return [];
  const rows = await db.select({ id: schema.wishlist.productId }).from(schema.wishlist).where(eq(schema.wishlist.customerId, c.id));
  return rows.map((r) => r.id);
}

/** Shared results layout: filters sidebar / bottom sheet, sort, grid and a useful empty state. */
export async function Listing({ cards, filters, empty }: { cards: ProductCard[]; filters: Filters; empty?: { title: string; text: string } }) {
  const results = applyFilters(cards, filters);
  const filtered = Object.entries(filters).some(([k, v]) => k !== "sort" && k !== "collection" && v !== undefined && v !== false && v !== "");
  // Each filter offers only what's left with the other filters applied, so no choice leads to an empty page.
  const without = (...keys: (keyof Filters)[]) => applyFilters(cards, { ...filters, ...Object.fromEntries(keys.map((k) => [k, k === "onSale" || k === "inStock" || k === "freeDelivery" ? false : undefined])) });
  const facets: FacetData = {
    ...facetsFrom(cards),
    brands: facetsFrom(without("brand")).brands,
    colors: facetsFrom(without("color")).colors,
    sizes: facetsFrom(without("size")).sizes,
    prices: without("min", "max").map((c) => c.price),
    // A toggle shows only when it would change the list (or is already on).
    toggles: (() => { const base = without("inStock", "onSale", "freeDelivery"); const splits = (f: (c: ProductCard) => boolean) => base.some(f) && base.some((c) => !f(c)); return { inStock: splits((c) => c.inStock), onSale: splits((c) => c.discountPct > 0), freeDelivery: splits((c) => c.freeDelivery) }; })(),
    hasRatings: cards.some((c) => c.ratingCount > 0),
  };
  const wished = await wishedIds();
  return (
    <Suspense>
      <div className="flex gap-6">
        <DesktopFilters facets={facets} />
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-sm text-ink-soft" aria-live="polite">{results.length} {results.length === 1 ? "item" : "items"}</p>
            <div className="flex items-center gap-2"><MobileFilters facets={facets} count={results.length} /><SortSelect ratings={facets.hasRatings} /></div>
          </div>
          <ActiveFilters facets={facets} />
          {results.length ? <PendingDim><ProductGrid products={results} wished={wished} priorityCount={4} /></PendingDim> : (
            <div className="card flex flex-col items-center gap-3 p-10 text-center">
              <SearchX size={32} strokeWidth={1.25} aria-hidden />
              <p className="font-display text-2xl">{filters.q ? `Nothing found for “${filters.q}”` : filtered ? "No items match these filters" : empty?.title ?? "Nothing here yet"}</p>
              <p className="text-sm text-ink-soft">{filters.q ? "Check the spelling, try a shorter word, or browse below." : filtered ? "Take off a filter above to see more." : empty?.text ?? "New stock is on the way. Have a look at everything else we have."}</p>
              {filters.q && (
                <div className="flex flex-wrap justify-center gap-2" data-testid="search-ideas">
                  <span className="w-full text-xs font-bold tracking-[0.08em] text-ink-soft uppercase">Try</span>
                  {["thermal", "leggings", "night suit", "socks", "briefs", "handkerchief"].map((t) => <Link key={t} href={`/shop?q=${encodeURIComponent(t)}`} className="inline-flex min-h-10 items-center border border-line px-3 py-1.5 text-sm hover:border-ink">{t}</Link>)}
                </div>
              )}
              <EmptyLinks />
              <Link href="/shop" className="btn btn-primary">See all products</Link>
            </div>
          )}
        </div>
      </div>
    </Suspense>
  );
}
