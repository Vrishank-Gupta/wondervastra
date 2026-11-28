import type { Metadata } from "next";
import { WhatsAppGroupBand } from "@/components/store/whatsapp-group";
import { ComingSoonBand } from "@/components/store/coming-soon-band";
import { PerksBar, ShopWithConfidence } from "@/components/store/trust";
import { JsonLd, liveRanges, organization, rangeShort, website } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { ArrowRight, Star } from "lucide-react";
import { db, schema } from "@/db";
import { Countdown } from "@/components/store/countdown";
import { CopyCode } from "@/components/store/copy-code";
import { TrustStrip } from "@/components/store/footer";
import { HeroCarousel, type Slide } from "@/components/store/hero-carousel";
import { PromoHero } from "@/components/store/promo-hero";
import { activePromo } from "@/lib/promo";
import { ProductCard } from "@/components/store/product-card";
import { RangeGrid } from "@/components/store/range-grid";
import { ProductRail, SectionTitle } from "@/components/store/product-rail";
import { wishedIds } from "@/components/store/listing";
import { BrandTile } from "@/components/store/brand-tile";
import { getActiveBrands, getActiveCategories, getAllCards, getLiveOffers, getLiveSales, salesWithItems } from "@/lib/catalog";
import { isLive, isOpenEnded, offerTiers } from "@/lib/pricing";
import { money } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { bannerSrc } from "@/lib/home-banners";

export const metadata: Metadata = { alternates: { canonical: "/", types: { "text/markdown": "/llms.txt" } } };

export default async function Home() {
  const [settings, categories, brands, cards, sales, offers, wished, topReviews, coupons] = await Promise.all([
    getSettings(), getActiveCategories(), getActiveBrands(), getAllCards(), getLiveSales(), getLiveOffers(), wishedIds(),
    db.select().from(schema.reviews).where(eq(schema.reviews.status, "approved")).orderBy(desc(schema.reviews.rating), desc(schema.reviews.createdAt)).limit(12),
    db.select().from(schema.coupons).where(eq(schema.coupons.active, true)).orderBy(desc(schema.coupons.createdAt)),
  ]);
  const now = Date.now();
  const buyable = cards.filter((c) => c.inStock);
  const bestsellers = buyable.filter((c) => c.featured || c.tags.includes("bestseller")).slice(0, 10);
  const byNew = [...buyable].sort((a, b) => Number(b.tags.includes("new")) - Number(a.tags.includes("new")) || b.createdAt - a.createdAt);
  const fresh = byNew.slice(0, 10);
  const house = brands.find((b) => b.isHouse) ?? null;
  const houseItems = house ? cards.filter((c) => c.brandId === house.id) : [];
  const partners = brands.filter((b) => !b.isHouse);
  // House-label drops get their own section, so the generic rail only shows partner-brand launches.
  const soon = cards.filter((c) => c.comingSoon && !c.isHouse);
  const sale = salesWithItems(sales, cards)[0];
  const saleItems = buyable.filter((c) => c.saleName === sale?.name).slice(0, 10);
  const shownCoupons = coupons.filter((c) => isLive(c, now) && (c.usageLimit == null || c.usedCount < c.usageLimit) && c.description).slice(0, 2);
  const quotes = topReviews.filter((r) => r.rating >= 4 && r.body).slice(0, 3);
  const catImage = (slug: string) => {
    const c = categories.find((x) => x.slug === slug);
    return c ? c.image ?? cards.find((p) => p.categoryId === c.id)?.images[0]?.url ?? null : null;
  };
  const daysLeft = sale ? Math.max(1, Math.ceil((sale.endsAt - now) / 86_400_000)) : 0;

  const saleScope = sale ? (sale.scope === "all" ? "everything" : sale.scope === "category" ? categories.filter((c) => sale.targetIds.includes(c.id)).map((c) => c.name.toLowerCase()).join(" and ") || "selected styles" : sale.scope === "brand" ? brands.filter((b) => sale.targetIds.includes(b.id)).map((b) => b.name).join(" and ") || "selected brands" : "selected styles") : "";
  // While a dated campaign runs (lib/promo.ts), its banner replaces the slideshow.
  const promo = activePromo(now);
  const slides: Slide[] = [
    ...(categories.some((c) => c.slug === "kids-thermals" && !c.comingSoon) ? [{ key: "kids", eyebrow: "Ages 2 to 11 · Amul, Dollar", title: "Kids' thermals",
      text: "Soft, warm layers for little ones. 100% original brands, below MRP.", cta: "Shop kids'", href: "/c/kids-thermals",
      ...bannerSrc("kids"), alt: "Boy in a Dollar Ultra charcoal thermal top and trouser" }] : []),
    ...(sale ? [{
      key: "sale", eyebrow: isOpenEnded(sale.endsAt) ? "On now" : `Ends in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`, title: sale.name,
      text: `${sale.type === "percent" ? `${sale.value}% off` : `${money(sale.value)} off`} ${saleScope}.`, cta: "Shop the sale", href: "/sale",
      ...bannerSrc("sale"), alt: "Man in warm winter wear outdoors in the snow",
    }] : []),
    ...(partners.length > 0 ? [{ key: "brands", eyebrow: `${partners.length} trusted ${partners.length === 1 ? "brand" : "brands"}`, title: "Brands you know",
      text: `${partners.slice(0, 4).map((b) => b.name).join(", ")}${partners.length > 4 ? " and more" : ""}. Genuine stock, one cart.`, cta: "Shop by brand", href: "/brands",
      ...bannerSrc("brands"), alt: "Man in a Dollar Ultra full-sleeve thermal set" }] : []),
    ...(house ? [{ key: "label", eyebrow: houseItems.some((c) => !c.comingSoon) ? "Our own label" : "Coming soon", title: house.name,
      text: house.tagline ?? "Our own label.", cta: houseItems.some((c) => !c.comingSoon) ? "Shop the label" : "Get notified", href: `/brands/${house.slug}`,
      ...bannerSrc("label"), alt: "Man in a plain white hoodie" }] : []),
  ];

  // A tile for every range on sale (a new category gets one as soon as it has a listing with a photo).
  const TILE_TEXT: Record<string, string> = { "kids-thermals": "Warmers for ages 2 to 11", "mens-thermals": "Warm base layers for winter", "womens-thermals": "Soft, warm layers for her" };
  const promos = categories
    .filter((c) => !c.comingSoon && !houseItems.some((h) => h.categoryId === c.id) && catImage(c.slug))
    .map((c) => ({ slug: c.slug, title: c.name.replace(/Thermals$/, "thermals"), text: TILE_TEXT[c.slug] ?? c.tagline ?? "Original brands, below MRP" }));
  const launching = categories.filter((c) => c.comingSoon && !houseItems.some((h) => h.categoryId === c.id));

  return (
    <>
      <JsonLd data={[organization(settings, partners.map((b) => b.name), liveRanges(categories)), website(settings)]} />
      <h1 className="sr-only">{`WonderVastra: 100% original branded ${rangeShort(liveRanges(categories))}, below MRP`}</h1>
      {promo ? <PromoHero promo={promo} cards={cards} extra={offerTiers(offers).at(-1)?.reward.replace(/ off.*$/, "") ?? null} /> : <HeroCarousel slides={slides} winter={settings.winterLook} />}
      <div className="border-b border-line"><PerksBar settings={settings} className="container-x py-3 lg:justify-center" /></div>

      {(offers.length > 0 || shownCoupons.length > 0) && (
        <section aria-label="Offers" className="border-b border-line">
          <div className="container-x py-3"><div className="rail lg:grid lg:grid-flow-col lg:auto-cols-fr">
            {offerTiers(offers).length > 0 && (
              <div className="flex min-w-[12rem] shrink-0 flex-col justify-center pr-2 lg:min-w-0">
                <p className="text-[13px] font-bold tracking-[0.1em] uppercase">Extra savings</p>
                <p className="text-xs text-ink-soft">On top of prices already below MRP. Applied in your cart.</p>
              </div>
            )}
            {offerTiers(offers).map((t) => (
              <div key={`${t.minPieces}-${t.minSubtotal}-${t.reward}`} className="flex min-w-[13rem] shrink-0 items-center gap-3 border border-dashed border-ink/40 px-4 py-3">
                <span className="leading-none"><span className="block text-[11px] font-bold tracking-[0.1em] text-madder uppercase">Extra</span><span className="font-display text-3xl text-madder">{t.reward.replace(/ off.*$/, "").replace("Free delivery", "Free")}</span></span>
                <span className="text-xs leading-snug"><b className="block text-[13px] uppercase">{t.reward.startsWith("Free") ? "Delivery" : "Off on top"}</b>{t.label.toLowerCase().startsWith("pick") ? `${t.label} pieces, mix any styles` : `${t.label} or more`}</span>
              </div>
            ))}
            {shownCoupons.map((c) => (
              <div key={c.id} className="flex min-w-[17rem] shrink-0 items-center justify-between gap-3 border border-dashed border-ink/40 px-4 py-3">
                <span className="text-xs leading-snug"><b className="block text-[13px] uppercase">{c.description}</b>Use code at checkout</span>
                <CopyCode code={c.code} />
              </div>
            ))}
          </div></div>
        </section>
      )}


      {promos.length > 0 && (
        <section aria-label="Shop by range" className={`container-x grid gap-2 pt-8 sm:gap-3 sm:pt-10 ${promos.length >= 3 ? "grid-cols-3" : promos.length === 2 ? "grid-cols-2" : ""}`}>
          {promos.map((p) => (
            <Link key={p.slug} href={`/c/${p.slug}`} className={`group relative block overflow-hidden bg-sand-soft sm:aspect-[5/4] lg:aspect-[16/11] ${promos.length >= 2 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
              <Image src={catImage(p.slug)!} alt="" fill sizes={promos.length >= 3 ? "(max-width:640px) 100vw, 33vw" : "(max-width:640px) 100vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className={`absolute inset-x-0 bottom-0 text-white sm:p-7 ${promos.length >= 2 ? "p-2.5" : "p-5"}`}>
                <span className={`font-display block leading-[0.95] ${promos.length >= 3 ? "text-xl sm:text-3xl lg:text-4xl xl:text-5xl" : promos.length === 2 ? "text-2xl sm:text-5xl" : "text-4xl sm:text-5xl"}`}>{p.title}</span>
                <span className={`mt-1 text-sm text-white/85 ${promos.length >= 2 ? "hidden sm:block" : "block"}`}>{p.text}</span>
                <span className="mt-2 hidden items-center gap-1 sm:mt-3 sm:inline-flex text-xs font-bold tracking-[0.1em] uppercase underline underline-offset-4">Shop now <ArrowRight size={14} aria-hidden /></span>
              </span>
            </Link>
          ))}
        </section>
      )}
      {/* One grid with a tab per range: fills the screen while each range has only a few styles. */}
      <RangeGrid title="Shop thermals" wished={wished} tabs={[
        { label: "All", href: "/shop", items: fresh.slice(0, 10), count: buyable.length },
        ...categories.filter((c) => !c.comingSoon && !houseItems.some((h) => h.categoryId === c.id)).map((c) => {
          const all = byNew.filter((p) => p.categoryId === c.id);
          return { label: c.name.replace(/\s+thermals?$/i, ""), href: `/c/${c.slug}`, items: all.slice(0, 10), count: all.length };
        }),
      ]} />
      <section aria-label="Family pack" className="container-x pt-8 sm:pt-12">
        <Link href="/family-pack" className="group flex flex-wrap items-center justify-between gap-3 border border-ink bg-sand-soft px-4 py-4 sm:px-6 sm:py-5" data-testid="family-pack-cta">
          <span>
            <span className="eyebrow block text-madder">Whole family, one order</span>
            <span className="font-display block text-2xl leading-tight sm:text-3xl">Build a family pack</span>
            <span className="mt-1 block text-sm text-ink-soft">Pick a thermal and size for each person, kids and adults. More pieces, more extra off.</span>
          </span>
          <span className="btn btn-primary">Start <ArrowRight size={16} aria-hidden /></span>
        </Link>
      </section>
      {partners.length > 0 && (
        <section className="container-x pt-8 sm:pt-12" aria-label="Shop by brand">
          <SectionTitle title="Shop by brand" href="/brands" cta="All brands" />
          <div className="rail lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-3" style={{ "--n": Math.min(5, partners.length + (house ? 1 : 0)) } as React.CSSProperties}>
            {[...(house ? [house] : []), ...partners].slice(0, 10).map((b) => (
              <div key={b.id} className="w-[40%] shrink-0 sm:w-[28%] lg:w-auto"><BrandTile brand={b} /></div>
            ))}
          </div>
        </section>
      )}
      {/* Ranges launching next with nothing listed yet (ticked "Show as Coming soon" in admin). */}
      <ComingSoonBand categories={launching.filter((c) => c.productCount === 0)} whatsappGroupUrl={settings.whatsappGroupUrl} />







      <ProductRail title="Bestsellers" href="/shop" products={bestsellers} wished={wished} />

      {sale && saleItems.length > 0 && (
        <section className="pt-12 sm:pt-16">
          <div className="bg-madder text-white">
            <div className="container-x flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-8 sm:py-10">
              <div>
                <p className="eyebrow text-white/80">{isOpenEnded(sale.endsAt) ? "On now" : "Limited time"} · {sale.type === "percent" ? `${sale.value}% off` : `${money(sale.value)} off`}</p>
                <h2 className="mt-1 text-5xl sm:text-7xl">{sale.name}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {!isOpenEnded(sale.endsAt) && <Countdown endsAt={sale.endsAt} dark />}
                <Link href="/sale" className="btn bg-white text-ink hover:bg-ink hover:text-white">Shop the sale <ArrowRight size={16} aria-hidden /></Link>
              </div>
            </div>
          </div>
          <div className="container-x pt-5">
            <div className="rail">
              {saleItems.map((p) => (
                <div key={p.id} className="w-[44%] shrink-0 sm:w-[30%] lg:w-[calc((100%-3*0.75rem)/4)] xl:w-[calc((100%-4*0.75rem)/5)]">
                  <ProductCard p={p} wished={wished.includes(p.id)} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {house && houseItems.length > 0 && (
        <section className="mt-12 bg-ink pb-12 text-white sm:mt-16 sm:pb-16">
          <div className="container-x flex flex-wrap items-end justify-between gap-4 pt-10 sm:pt-14">
            <div>
              <p className="eyebrow text-white/70">Our own label{houseItems.every((c) => c.comingSoon) ? " · Coming soon" : ""}</p>
              <h2 className="mt-1 text-5xl sm:text-7xl">{house.name}</h2>
              {house.tagline && <p className="mt-2 max-w-md text-white/75">{house.tagline}</p>}
            </div>
            <Link href={`/brands/${house.slug}`} className="btn bg-white text-ink hover:bg-madder hover:text-white">Explore the label <ArrowRight size={16} aria-hidden /></Link>
          </div>
          <div className="container-x pt-6">
            <div className="rail">
              {houseItems.slice(0, 10).map((p) => (
                <div key={p.id} className="w-[44%] shrink-0 sm:w-[30%] lg:w-[calc((100%-3*0.75rem)/4)] [&_.text-ink-soft]:text-white/70 [&_.text-slate]:text-white/80">
                  <ProductCard p={p} wished={wished.includes(p.id)} />
                </div>
              ))}
            </div>
            {houseItems.some((c) => c.comingSoon) && <p className="mt-4 text-sm text-white/70">Tap any piece and choose “Notify me” to hear the day it drops.</p>}
          </div>
        </section>
      )}


      {soon.length > 0 && (
        <section className="mt-12 bg-sand-soft pb-12 sm:mt-16 sm:pb-16">
          <ProductRail title="Launching soon" products={soon} wished={wished} />
          <p className="container-x mt-4 text-sm text-ink-soft">
            {launching.length > 0 && <>{launching.map((c) => c.name).join(", ").replace(/, ([^,]*)$/, " and $1")} are on the way. </>}Tap any item and choose “Notify me” to hear the day it launches.
          </p>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="container-x pt-12 sm:pt-16">
          <SectionTitle title="What buyers say" />
          <div className="grid gap-3 md:grid-cols-3">
            {quotes.map((r) => (
              <figure key={r.id} className="bg-sand-soft p-5">
                <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={15} className="fill-ink" aria-hidden />)}</div>
                <blockquote className="mt-3 text-[15px] leading-relaxed">{r.body}</blockquote>
                <figcaption className="mt-3 text-xs font-bold tracking-[0.06em] uppercase">{r.name} · Verified buyer</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <ShopWithConfidence settings={settings} brands={partners.map((b) => b.name)} />
      <WhatsAppGroupBand url={settings.whatsappGroupUrl} />
      <div className="pt-12 sm:pt-16"><TrustStrip settings={settings} /></div>
    </>
  );
}
