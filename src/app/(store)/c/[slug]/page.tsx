import { abs, brandPhrase, breadcrumbs, faqPage, itemList, JsonLd } from "@/lib/seo";
import { guideProducts } from "@/lib/guides";
import { collectionFacts } from "@/lib/product-facts";
import { CollectionFaq } from "@/components/store/collection-faq";
import { ComingSoonBand } from "@/components/store/coming-soon-band";
import { PerksBar } from "@/components/store/trust";
import { areaLabel } from "@/lib/delivery-area";
import { getSettings } from "@/lib/settings";
import { money } from "@/lib/format";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CurrentIntoView, ReadMore } from "@/components/store/read-more";
import { filtersFromParams, Listing, withFilters } from "@/components/store/listing";
import { Bell } from "lucide-react";
import { getActiveCategories, getAllCards } from "@/lib/catalog";
import { AUDIENCES } from "@/lib/home-banners";
import { forWho, idsFor, rangeHref, rangesFor, shortRange, whoOf, WHO_LABEL } from "@/lib/ranges";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [cats, cards, sp, s] = await Promise.all([getActiveCategories(), getAllCards(), searchParams, getSettings()]);
  const cat = cats.find((c) => c.slug === slug);
  if (!cat) return {};
  const area = areaLabel(s);
  const ids = new Set([cat.id, ...cats.filter((c) => c.parentId === cat.id).map((c) => c.id)]);
  const items = cards.filter((c) => ids.has(c.categoryId) && c.inStock);
  const brands = [...new Set(items.map((c) => c.brandName).filter(Boolean))] as string[];
  const from = items.length ? Math.min(...items.map((c) => c.price)) : 0;
  const description = cat.comingSoon
    ? `${cat.name} are coming soon to WonderVastra: the same original brands, below MRP, with free delivery across ${area}.${cat.tagline ? ` ${cat.tagline}.` : ""}`
    : `Buy ${cat.name.toLowerCase()} online in ${area}${brands.length ? ` from ${brandPhrase(brands)}` : ""}. 100% original${from ? `, from ${money(from)}` : ""}, below MRP, with free delivery across ${area}.${cat.tagline ? ` ${cat.tagline}.` : ""}`;
  // Baby/Boys/Girls shortcuts are real landing pages; other filter combinations aren't indexed.
  const indexable = Object.keys(sp).every((k) => k === "collection");
  return {
    title: `${cat.name} online${sp.collection ? ` · ${String(sp.collection).replace(/^./, (c) => c.toUpperCase())}` : ""}`, description,
    alternates: { canonical: sp.collection && indexable ? `/c/${cat.slug}?collection=${sp.collection}` : `/c/${cat.slug}`, types: { "text/markdown": `/c/${cat.slug}.md` } },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: { images: cat.image ? [cat.image] : undefined },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const [cats, cards, settings, products] = await Promise.all([getActiveCategories(), getAllCards(), getSettings(), guideProducts()]);
  const cat = cats.find((c) => c.slug === slug);
  if (!cat) notFound();
  // A main category shows everything in its sub-categories too, with a chip for each; a sub-category
  // shows its siblings, so shoppers can hop between Ankle and Crew socks.
  const parent = cat.parentId ? cats.find((c) => c.id === cat.parentId) ?? null : null;
  const sp = await searchParams;
  // Opened from Women (or Men, Kids) for a range they share, like socks: only that group's types and items.
  const forGroup = forWho(sp.for, cat, cats);
  const inGroup = forGroup ? idsFor(cats, forGroup) : null;
  const subs = cats.filter((c) => c.parentId === (parent?.id ?? cat.id) && !c.comingSoon && (!inGroup || inGroup.has(c.id)));
  const ids = new Set([cat.id, ...(parent ? [] : subs.map((c) => c.id))]);
  const to = (slug: string) => withFilters(forGroup ? `/c/${slug}?for=${forGroup}` : `/c/${slug}`, sp);
  const inCat = cards.filter((c) => ids.has(c.categoryId));
  const slugs = new Set(cats.filter((c) => ids.has(c.id)).map((c) => c.slug));
  const about = collectionFacts(cat.name, products.filter((p) => slugs.has(p.categorySlug)), settings);
  const filters = filtersFromParams(sp);
  // "Baby / Boys / Girls" style shortcuts appear when listings in this category carry those tags.
  const audiences = AUDIENCES.filter((a) => inCat.some((c) => c.tags.includes(a.tag)));
  // The Men / Women / Kids group this category sits in, with its other categories to hop between.
  // A type's own group (it falls back to its category's when not set), so "Kids socks" inside Socks says Kids.
  const who = forGroup ?? whoOf(cat) ?? whoOf(parent);
  const siblings = who ? rangesFor(cats, who) : [];
  const chip = (on: boolean) => `shrink-0 border px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase transition-colors ${on ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"}`;
  return (
    <>
      <JsonLd data={[
        breadcrumbs([{ name: "Home", path: "/" }, ...(who ? [{ name: WHO_LABEL[who], path: `/${who}` }] : []), ...(parent ? [{ name: parent.name, path: `/c/${parent.slug}` }] : []), { name: cat.name, path: `/c/${cat.slug}` }]),
        { "@context": "https://schema.org", "@type": "CollectionPage", name: cat.name, url: abs(`/c/${cat.slug}`), description: cat.description || about.intro || undefined, isPartOf: { "@id": abs("/#website") } },
        itemList(cat.name, inCat.filter((c) => c.inStock)),
        ...(about.faq.length ? [faqPage(about.faq)] : []),
      ]} />
      <div className="bg-sand-soft">
        <div className="container-x py-7 sm:py-10">
          <nav aria-label="Breadcrumb" className="mb-2 text-xs font-semibold tracking-[0.06em] text-ink-soft uppercase"><Link href="/" className="hover:underline">Home</Link> / {who ? <Link href={withFilters(`/${who}`, sp)} className="hover:underline">{WHO_LABEL[who]}</Link> : <Link href={withFilters("/shop", sp)} className="hover:underline">Shop</Link>} / {parent && <><Link href={to(parent.slug)} className="hover:underline">{parent.name}</Link> / </>}{cat.name}</nav>
          <h1 className="text-5xl sm:text-7xl">{cat.name}</h1>
          {cat.tagline && <p className="mt-2 text-ink-soft">{cat.tagline}{inCat.length > 0 && <> · {inCat.length} {inCat.length === 1 ? "style" : "styles"}</>}</p>}
          {/* Phones: two lines and "Read more", so the products start near the top. */}
          {(cat.description || about.intro) && <ReadMore className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft" text={cat.description || about.intro} />}
          {!cat.comingSoon && <PerksBar settings={settings} className="-mx-4 mt-4 px-4 sm:mx-0 sm:px-0" />}
        </div>
      </div>
      {cat.comingSoon && inCat.length > 0 && (
        <div className="bg-ink text-white">
          <p className="container-x flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-sm">
            <Bell size={16} aria-hidden className="text-madder" /><b className="tracking-[0.06em] uppercase">Coming soon</b>
            <span className="text-white/75">This range isn&apos;t on sale yet. Open any item and tap “Notify me” to hear the day it launches.</span>
            <Link href="/shop" className="ml-auto text-xs font-bold tracking-[0.08em] uppercase underline underline-offset-4">Shop what&apos;s live</Link>
          </p>
        </div>
      )}
      <CurrentIntoView />
      <div className="container-x py-6">
        {siblings.length > 1 && (
          <nav aria-label={`${WHO_LABEL[who!]}'s categories`} data-current-into-view className="scrollbar-none -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" data-testid="group-ranges">
            <Link href={withFilters(`/${who}`, sp)} className={chip(false)}>All {WHO_LABEL[who!].toLowerCase()}</Link>
            {siblings.map((r) => <Link key={r.id} href={withFilters(rangeHref(r.slug, who, [r.audience]), sp)} aria-current={r.id === (parent ?? cat).id ? "page" : undefined} className={chip(r.id === (parent ?? cat).id)}>{shortRange(r.name)}{r.comingSoon && <span className="ml-1 font-semibold opacity-70">· Soon</span>}</Link>)}
          </nav>
        )}
        {subs.length > 0 && (
          <nav aria-label={`Types of ${(parent ?? cat).name}`} data-current-into-view className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" data-testid="sub-ranges">
            <Link href={to((parent ?? cat).slug)} aria-current={!parent ? "page" : undefined} className={chip(!parent)}>All {(parent ?? cat).name}</Link>
            {subs.map((c) => <Link key={c.id} href={to(c.slug)} aria-current={c.id === cat.id ? "page" : undefined} className={chip(c.id === cat.id)}>{c.name}</Link>)}
          </nav>
        )}
        {audiences.length > 1 && (
          <nav aria-label={`${cat.name} by age`} className="scrollbar-none -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <Link href={`/c/${cat.slug}`} className={chip(!filters.collection)}>All</Link>
            {audiences.map((a) => <Link key={a.tag} href={`/c/${cat.slug}?collection=${a.tag}`} className={chip(filters.collection === a.tag)}>{a.label} <span className="font-semibold opacity-70">· {a.sub}</span></Link>)}
          </nav>
        )}
        {inCat.length > 0
          ? <Listing cards={inCat} filters={filters} />
          : <ComingSoonBand page categories={[cat]} whatsappGroupUrl={settings.whatsappGroupUrl} />}
      </div>
      <CollectionFaq title={`${cat.name}: common questions`} faq={about.faq} />
    </>
  );
}
