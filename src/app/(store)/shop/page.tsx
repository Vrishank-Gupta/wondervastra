import type { Metadata } from "next";
import Link from "next/link";
import { filtersFromParams, Listing, withFilters } from "@/components/store/listing";
import { getActiveCategories, getAllCards } from "@/lib/catalog";
import { getSettings } from "@/lib/settings";
import { PerksBar } from "@/components/store/trust";
import { liveRanges, rangeShort } from "@/lib/seo";
import { rangesFor, WHO_LABEL } from "@/lib/ranges";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const [sp, cats] = await Promise.all([searchParams, getActiveCategories()]);
  const base: Metadata = { title: "Shop all", description: "Shop 100% original " + rangeShort(liveRanges(cats)) + " online from Amul, Dollar and Lux, always below MRP. Free delivery across Delhi NCR. Secure UPI and card payments.", alternates: { canonical: "/shop", types: { "text/markdown": "/shop.md" } } };
  // Search results and filter combinations aren't indexed: endless near-duplicates. Links on them still count.
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 60) : "";
  // The browser tab and history say what was searched for.
  const titled = q ? { ...base, title: `Search: ${q}` } : base;
  return Object.keys(sp).length ? { ...titled, robots: { index: false, follow: true } } : titled;
}
const TITLES: Record<string, string> = { kids: "Kids' thermals", boys: "Boys' thermals", girls: "Girls' thermals", winter: "Winter warmers", everyday: "Everyday essentials", new: "New in", value: "Value packs", sport: "Sport & active", bestseller: "Bestsellers" };

export default async function Shop({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const filters = filtersFromParams(sp);
  const [cards, cats, settings] = await Promise.all([getAllCards(), getActiveCategories(), getSettings()]);
  const title = filters.q ? `Results for “${filters.q}”` : filters.collection ? (TITLES[filters.collection] ?? filters.collection) : "Shop all";
  return (
    <div className="container-x py-6">
      <h1 className="text-5xl sm:text-7xl">{title}</h1>
      <PerksBar settings={settings} className="-mx-4 mt-3 px-4 sm:mx-0 sm:px-0" />
      <nav aria-label="Categories" className="scrollbar-none -mx-4 mt-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {/* Men / Women / Kids first, then each category on its own. */}
        {(["men", "women", "kids"] as const).filter((w) => rangesFor(cats, w).length > 0).map((w) => <Link key={w} href={withFilters(`/${w}`, sp)} className="flex min-h-11 shrink-0 items-center border border-ink bg-ink px-4 py-2 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-madder hover:border-madder">{WHO_LABEL[w]}</Link>)}
        {cats.filter((c) => !c.parentId).map((c) => <Link key={c.id} href={withFilters(`/c/${c.slug}`, sp)} className="flex min-h-11 shrink-0 items-center border border-[#cfcfcf] px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-white">{c.name}{c.comingSoon && <span className="ml-1.5 text-ink-soft">· Soon</span>}</Link>)}
      </nav>
      <Listing cards={cards} filters={filters} />
    </div>
  );
}
