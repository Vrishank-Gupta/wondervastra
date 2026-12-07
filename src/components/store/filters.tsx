"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import { SlidersHorizontal, X } from "lucide-react";

export type FacetData = {
  brands: { slug: string; name: string }[]; colors: { name: string; hex: string | null }[]; sizes: string[]; maxPrice: number;
  /** Prices of what's listed with the other filters on (for the price bands' counts). */
  prices?: number[];
  /** Whether each yes/no filter would change the list. */
  toggles?: { inStock: boolean; onSale: boolean; freeDelivery: boolean };
  hasRatings?: boolean;
};

// Bands that don't overlap: ₹600 is in "₹600 – ₹999" only.
const PRICES = [
  { label: "Under ₹300", max: 29900 },
  { label: "₹300 – ₹599", min: 30000, max: 59900 },
  { label: "₹600 – ₹999", min: 60000, max: 99900 },
  { label: "₹1,000 and above", min: 100000 },
];
const SORTS = [
  { value: "", label: "Recommended" },
  { value: "new", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "discount", label: "Biggest discount" },
  { value: "rating", label: "Top rated" },
];

/**
 * Filters live in the URL (shareable, back-button friendly). The controls update instantly (optimistic)
 * while the filtered results load, so a tap never looks ignored on a slow connection.
 */
function useParamsEditor() {
  const router = useRouter();
  const pathname = usePathname();
  const real = useSearchParams();
  const [params, setOptimistic] = useOptimistic(real as unknown as URLSearchParams, (_: URLSearchParams, next: URLSearchParams) => next);
  const [pending, start] = useTransition();
  // Replace, not push: trying a few filters shouldn't take as many Back taps to leave the page.
  const go = (next: URLSearchParams) => start(() => { setOptimistic(next); router.replace(`${pathname}${next.toString() ? `?${next.toString()}` : ""}`, { scroll: false }); });
  // Let the results dim while they load (PendingDim listens).
  useEffect(() => { window.dispatchEvent(new CustomEvent("wv-filters-pending", { detail: pending })); }, [pending]);
  return {
    params,
    pending,
    set(patch: Record<string, string | null>) {
      const next = new URLSearchParams(params.toString());
      for (const [k, v] of Object.entries(patch)) { if (v) next.set(k, v); else next.delete(k); }
      go(next);
    },
    clear() {
      const next = new URLSearchParams();
      // Search terms, the brand page's category tab and the age shortcut aren't filters, so they survive "Clear".
      for (const k of ["q", "category", "collection", "for"]) { const v = params.get(k); if (v) next.set(k, v); }
      go(next);
    },
  };
}

const rs = (paise: number) => `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
/** A price range in words: max 49900 (up to ₹499, Shop by budget) → "Under ₹500"; "₹300 – ₹600"; "Above ₹1,000". */
export function priceLabel(min: string | null, max: string | null) {
  const lo = Number(min) || 0, hi = Number(max) || 0;
  if (lo && hi) return `${rs(lo)} – ${rs(hi)}`;
  if (hi) return `Under ${rs(hi % 10000 === 9900 ? hi + 100 : hi)}`;
  return `Above ${rs(lo)}`;
}

/**
 * The filters in use, each with an × to remove it, above the results: a filter brought along from another page
 * (Under ₹500, then Women) is visible and easy to take off.
 */
export function ActiveFilters({ facets }: { facets: FacetData }) {
  const { params, set, clear } = useParamsEditor();
  const chips: { label: string; remove: Record<string, string | null> }[] = [];
  if (params.get("min") || params.get("max")) chips.push({ label: priceLabel(params.get("min"), params.get("max")), remove: { min: null, max: null } });
  const brands = params.get("brand")?.split(",").filter(Boolean) ?? [];
  for (const b of brands) chips.push({ label: facets.brands.find((x) => x.slug === b)?.name ?? b, remove: { brand: brands.filter((x) => x !== b).join(",") || null } });
  if (params.get("color")) chips.push({ label: params.get("color")!, remove: { color: null } });
  if (params.get("size")) chips.push({ label: `Size ${params.get("size")}`, remove: { size: null } });
  if (params.get("inStock") === "1") chips.push({ label: "In stock", remove: { inStock: null } });
  if (params.get("onSale") === "1") chips.push({ label: "On discount", remove: { onSale: null } });
  if (params.get("freeDelivery") === "1") chips.push({ label: "Free delivery", remove: { freeDelivery: null } });
  if (!chips.length) return null;
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2" data-testid="active-filters">
      {chips.map((c) => (
        <button key={c.label} type="button" onClick={() => set(c.remove)} className="inline-flex min-h-9 items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 text-xs font-semibold text-white" aria-label={`Remove filter: ${c.label}`}>
          {c.label} <X size={14} aria-hidden />
        </button>
      ))}
      {chips.length > 1 && <button type="button" onClick={clear} className="text-xs font-medium underline underline-offset-2">Clear all</button>}
    </div>
  );
}

/** The results, faded while new ones load after a filter change, so stale items don't look current. */
export function PendingDim({ children }: { children: React.ReactNode }) {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setBusy(Boolean((e as CustomEvent).detail));
    window.addEventListener("wv-filters-pending", on);
    return () => window.removeEventListener("wv-filters-pending", on);
  }, []);
  return <div aria-busy={busy} className={`transition-opacity duration-200 ${busy ? "pointer-events-none opacity-50" : ""}`} data-testid="results">{children}</div>;
}

/** Sizes grouped the way people think of them: kids' ages, waist/chest in cm, letter sizes. "Free size" isn't a choice. */
function sizeGroups(sizes: string[]) {
  const pick = sizes.filter((x) => !/^free\s*size$/i.test(x));
  const groups = [
    { title: "Kids' age", list: pick.filter((x) => /\d\s*(Y|M)\b/i.test(x)) },
    { title: "Waist / chest (cm)", list: pick.filter((x) => /cm\b/i.test(x) && !/\d\s*(Y|M)\b/i.test(x)) },
    { title: "Adult", list: pick.filter((x) => /^(XS|S|M|L|XL|XXL|\dXL)$/i.test(x)) },
  ];
  const used = new Set(groups.flatMap((g) => g.list));
  groups.push({ title: "Other", list: pick.filter((x) => !used.has(x)) });
  return groups.filter((g) => g.list.length);
}

function FilterGroups({ facets }: { facets: FacetData }) {
  const { params, set, pending } = useParamsEditor();
  const check = "flex cursor-pointer items-center gap-2 py-1 text-sm";
  const toggle = (k: string) => (
    <input type="checkbox" className="size-4 accent-ink" checked={params.get(k) === "1"} onChange={(e) => set({ [k]: e.target.checked ? "1" : null })} />
  );
  return (
    <div className="relative space-y-5" aria-busy={pending}>
      <p className="sr-only" role="status">{pending ? "Updating results…" : ""}</p>
      {/* Only the yes/no filters that would change this list (or are on). */}
      {(() => {
        const t = facets.toggles ?? { inStock: true, onSale: true, freeDelivery: true };
        const shown = ([["inStock", "In stock only"], ["onSale", "On discount"], ["freeDelivery", "Free delivery"]] as const).filter(([k]) => t[k] || params.get(k) === "1");
        return shown.length > 0 && (
          <fieldset>
            <legend className="mb-1.5 font-sans text-sm font-medium">Availability & deals</legend>
            {shown.map(([k, label]) => <label key={k} className={check}>{toggle(k)} {label}</label>)}
          </fieldset>
        );
      })()}
      {facets.brands.length > 1 && (
        <fieldset>
          <legend className="mb-1.5 font-sans text-sm font-medium">Brand</legend>
          {facets.brands.map((b) => {
            const chosen = params.get("brand")?.split(",").filter(Boolean) ?? [];
            const on = chosen.includes(b.slug);
            return (
              <label key={b.slug} className={check}>
                <input type="checkbox" className="size-4 accent-ink" checked={on} onChange={() => {
                  const next = on ? chosen.filter((x) => x !== b.slug) : [...chosen, b.slug];
                  set({ brand: next.length ? next.join(",") : null });
                }} />
                {b.name}
              </label>
            );
          })}
        </fieldset>
      )}
      <fieldset>
        <legend className="mb-1.5 font-sans text-sm font-medium">Price</legend>
        {/* A range set elsewhere (Shop by budget's "Under ₹500") shows here as chosen, so it can be seen and changed. */}
        {(params.get("min") || params.get("max")) && !PRICES.some((p) => params.get("min") === (p.min?.toString() ?? null) && params.get("max") === (p.max?.toString() ?? null)) && (
          <label className={check}><input type="radio" name="price" className="size-4 accent-ink" checked readOnly />{priceLabel(params.get("min"), params.get("max"))}</label>
        )}
        {PRICES.map((p) => {
          const active = params.get("min") === (p.min?.toString() ?? null) && params.get("max") === (p.max?.toString() ?? null);
          // How many are in this band (with the other filters on); empty bands aren't offered.
          const n = facets.prices ? facets.prices.filter((x) => x >= (p.min ?? 0) && x <= (p.max ?? Infinity)).length : null;
          if (n === 0 && !active) return null;
          return (
            <label key={p.label} className={check}>
              <input type="radio" name="price" className="size-4 accent-ink" checked={active} onChange={() => set({ min: p.min?.toString() ?? null, max: p.max?.toString() ?? null })} />
              {p.label}{n != null && <span className="text-ink-soft">({n})</span>}
            </label>
          );
        })}
      </fieldset>
      {facets.colors.length > 0 && (
        <fieldset>
          <legend className="mb-2 font-sans text-sm font-medium">Colour</legend>
          {/* Swatch and name: White, Off White and Butter look alike as dots, and phones have no hover tooltips. */}
          <div className="flex flex-wrap gap-1.5">
            {facets.colors.map((c) => {
              const on = params.get("color") === c.name;
              return (
                <button key={c.name} type="button" aria-pressed={on} onClick={() => set({ color: on ? null : c.name })}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-xs border px-2 py-1 text-xs ${on ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}`}>
                  <span className="size-4 shrink-0 rounded-full border border-ink/15" style={{ background: c.hex ?? "#ddd" }} aria-hidden />{c.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      {sizeGroups(facets.sizes).length > 0 && (
        <fieldset>
          <legend className="mb-2 font-sans text-sm font-medium">Size</legend>
          {sizeGroups(facets.sizes).map((g, _, all) => (
            <div key={g.title} className="mb-2 last:mb-0">
              {all.length > 1 && <p className="mb-1 text-[11px] font-semibold tracking-[0.06em] text-ink-soft uppercase">{g.title}</p>}
              <div className="flex flex-wrap gap-1.5">
                {g.list.map((s) => {
                  const on = params.get("size") === s;
                  return <button key={s} type="button" aria-pressed={on} onClick={() => set({ size: on ? null : s })} className={`min-h-9 rounded-xs border px-3 py-1.5 text-xs ${on ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink"}`}>{s}</button>;
                })}
              </div>
            </div>
          ))}
        </fieldset>
      )}
    </div>
  );
}

export function SortSelect({ ratings = false }: { ratings?: boolean }) {
  const { params, set } = useParamsEditor();
  return (
    <select aria-label="Sort products" value={params.get("sort") ?? ""} onChange={(e) => set({ sort: e.target.value || null })} className="min-h-10 rounded-xs border border-line bg-transparent px-3 py-2 text-sm">
      {/* "Top rated" only once there are ratings to sort by. */}
      {SORTS.filter((s) => s.value !== "rating" || ratings || params.get("sort") === "rating").map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  );
}

export function DesktopFilters({ facets }: { facets: FacetData }) {
  const { params, clear } = useParamsEditor();
  const active = ["brand", "inStock", "onSale", "freeDelivery", "min", "max", "color", "size"].some((k) => params.get(k));
  return (
    <aside className="hidden w-56 shrink-0 lg:block">
      <div className="sticky top-32">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg">Filters</h2>
          {active && <button onClick={clear} className="text-xs font-medium underline">Clear all</button>}
        </div>
        <FilterGroups facets={facets} />
      </div>
    </aside>
  );
}

export function MobileFilters({ facets, count }: { facets: FacetData; count: number }) {
  const [open, setOpen] = useState(false);
  const { params, clear } = useParamsEditor();
  // Loading state of whichever filter was tapped (each control has its own editor).
  const [pending, setPending] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setPending(Boolean((e as CustomEvent).detail));
    window.addEventListener("wv-filters-pending", on);
    return () => window.removeEventListener("wv-filters-pending", on);
  }, []);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  // A proper sheet: focus inside, Esc closes, the page behind doesn't scroll, focus returns to the button.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closer.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", key);
    const btn = opener.current;
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); btn?.focus(); };
  }, [open]);
  const n = ["brand", "inStock", "onSale", "freeDelivery", "color", "size"].filter((k) => params.get(k)).length + (params.get("min") || params.get("max") ? 1 : 0);
  return (
    <>
      <button ref={opener} onClick={() => setOpen(true)} className="flex min-h-10 items-center gap-2 rounded-xs border border-line bg-transparent px-3 py-2 text-sm lg:hidden">
        <SlidersHorizontal size={15} aria-hidden /> Filters{n > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-[11px] text-ivory">{n}</span>}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col bg-ivory">
            <div className="flex items-center justify-between border-b border-line p-4">
              <h2 className="text-xl">Filters</h2>
              <button ref={closer} aria-label="Close filters" onClick={() => setOpen(false)} className="-mr-2 grid size-11 place-items-center"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4"><FilterGroups facets={facets} /></div>
            <div className="flex gap-2 border-t border-line p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
              <button onClick={clear} className="btn btn-white flex-1">Clear</button>
              {/* The count is the server's: while new results load it says so rather than showing the old number. */}
              {pending ? <button disabled className="btn btn-primary flex-[2] opacity-70">Updating…</button>
                : count === 0 ? <button onClick={clear} className="btn btn-primary flex-[2]">No matches · Clear filters</button>
                : <button onClick={() => setOpen(false)} className="btn btn-primary flex-[2]">Show {count} {count === 1 ? "item" : "items"}</button>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
