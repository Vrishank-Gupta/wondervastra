import { tilePhoto } from "@/lib/variety";
import Image from "next/image";
import Link from "next/link";
import { colsFor } from "@/lib/utils";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AUDIENCES, getActiveCategories, getAllCards } from "@/lib/catalog";
import { abs, breadcrumbs, itemList, JsonLd } from "@/lib/seo";
import { getSettings } from "@/lib/settings";
import { areaLabel } from "@/lib/delivery-area";
import { filtersFromParams, Listing, withFilters } from "./listing";
import { idsFor, rangeHref, rangesFor, type Who } from "@/lib/ranges";
import { PerksBar } from "./trust";

type SP = Promise<Record<string, string | string[] | undefined>>;

/** The ranges for Men, Women or Kids (ranges for everyone appear under each), main ranges first. */
async function rangesOf(who: Who) {
  return rangesFor(await getActiveCategories(), who);
}

export async function audienceMetadata(who: Who): Promise<Metadata> {
  const [ranges, s] = await Promise.all([rangesOf(who), getSettings()]);
  const label = AUDIENCES.find((a) => a.key === who)!.label;
  const names = ranges.filter((r) => !r.comingSoon).map((r) => r.name.replace(/^(men|women|kids)'?s?'?\s+/i, "").toLowerCase());
  return {
    title: `${label}: ${names.slice(0, 4).join(", ") || "shop"} online`,
    description: `Shop ${label.toLowerCase()}'s ${names.join(", ") || "range"} at WonderVastra: 100% original brands, below MRP, delivered across ${areaLabel(s)}.`,
    alternates: { canonical: `/${who}` },
  };
}

/** /men, /women, /kids: the ranges as photo tiles, then every listing in them with the usual filters. */
export async function AudiencePage({ who, searchParams }: { who: Who; searchParams: SP }) {
  const [ranges, cards, settings, sp, cats] = await Promise.all([rangesOf(who), getAllCards(), getSettings(), searchParams, getActiveCategories()]);
  if (!ranges.length) notFound();
  const label = AUDIENCES.find((a) => a.key === who)!.label;
  const ids = idsFor(cats, who);
  const items = cards.filter((c) => ids.has(c.categoryId));
  const photo = (id: string, image: string | null) => image ?? tilePhoto(cards.filter((c) => (c.categoryId === id || ranges.find((r) => r.id === id)?.subs.some((s) => s.id === c.categoryId)) && ids.has(c.categoryId)));
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Home", path: "/" }, { name: label, path: `/${who}` }]), itemList(label, items.filter((c) => c.inStock)), { "@context": "https://schema.org", "@type": "CollectionPage", name: label, url: abs(`/${who}`) }]} />
      <div className="bg-sand-soft">
        <div className="container-x py-7 sm:py-10">
          <nav aria-label="Breadcrumb" className="mb-2 text-xs font-semibold tracking-[0.06em] text-ink-soft uppercase"><Link href="/" className="hover:underline">Home</Link> / {label}</nav>
          <h1 className="text-5xl sm:text-7xl">{label}</h1>
          <p className="mt-2 text-ink-soft">{ranges.filter((r) => !r.comingSoon).map((r) => r.name).join(" · ")}</p>
          <PerksBar settings={settings} className="-mx-4 mt-4 px-4 sm:mx-0 sm:px-0" />
        </div>
      </div>
      <section aria-label={`${label}'s categories`} className={`container-x grid grid-cols-2 gap-2 pt-6 sm:gap-3 ${ranges.length >= 3 ? "sm:grid-cols-3" : ""} ${colsFor(ranges.length)}`} data-testid="audience-ranges">
        {ranges.map((r) => {
          const img = photo(r.id, r.image);
          return (
            <Link key={r.id} href={withFilters(rangeHref(r.slug, who, [r.audience]), sp)} className="group relative flex aspect-[4/3] items-end overflow-hidden bg-sand p-3 text-white sm:aspect-[3/2]">
              {img && <Image src={img} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-105" />}
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" aria-hidden />
              <span className="relative">
                <span className="block font-display text-xl leading-none sm:text-2xl">{r.name}</span>
                <span className="mt-1 block text-xs text-white/85">{r.comingSoon ? "Coming soon" : r.subs.length ? r.subs.map((s) => s.name).join(" · ") : `${r.productCount} ${r.productCount === 1 ? "style" : "styles"}`}</span>
              </span>
            </Link>
          );
        })}
      </section>
      <div className="container-x py-6">
        <h2 className="mb-4 text-3xl sm:text-4xl">Everything for {label.toLowerCase()}</h2>
        <Listing cards={items} filters={filtersFromParams(sp)} />
      </div>
    </>
  );
}
