import type { Metadata } from "next";
import { WhatsAppGroupBand } from "@/components/store/whatsapp-group";
import { ComingSoonBand } from "@/components/store/coming-soon-band";
import { PerksBar, ShopWithConfidence } from "@/components/store/trust";
import { JsonLd, liveRanges, organization, rangeShort, website } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { ArrowRight, ChevronRight } from "lucide-react";
import { db, schema } from "@/db";
import { Countdown } from "@/components/store/countdown";
import { CopyCode } from "@/components/store/copy-code";
import { HeroCarousel, type Slide } from "@/components/store/hero-carousel";
import { PromoHero } from "@/components/store/promo-hero";
import { activePromo } from "@/lib/promo";
import { ProductCard } from "@/components/store/product-card";
import { RangeGrid } from "@/components/store/range-grid";
import { StoriesCarousel } from "@/components/store/stories-carousel";
import { homeStories, storyStats } from "@/lib/stories";
import { idsFor, rangesFor, shortRange, WHO_LABEL, rangeHref } from "@/lib/ranges";
import { ProductRail, SectionTitle } from "@/components/store/product-rail";
import { wishedIds } from "@/components/store/listing";
import { BrandTile } from "@/components/store/brand-tile";
import { getActiveBrands, getActiveCategories, getAllCards, getLiveOffers, getLiveSales, salesWithItems } from "@/lib/catalog";
import { isLive, isOpenEnded, offerTiers } from "@/lib/pricing";
import { money } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { bannerSrc } from "@/lib/home-banners";
import { familyOf, interleave, tilePhoto, varied } from "@/lib/variety";
import { colsFor } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/", types: { "text/markdown": "/llms.txt" } } };

export default async function Home() {
  const [settings, categories, brands, cards, sales, offers, wished, topReviews, coupons] = await Promise.all([
    getSettings(), getActiveCategories(), getActiveBrands(), getAllCards(), getLiveSales(), getLiveOffers(), wishedIds(),
    db.select().from(schema.reviews).where(eq(schema.reviews.status, "approved")).orderBy(desc(schema.reviews.rating), desc(schema.reviews.createdAt)).limit(12),
    db.select().from(schema.coupons).where(eq(schema.coupons.active, true)).orderBy(desc(schema.coupons.createdAt)),
  ]);
  const now = Date.now();
  const buyable = cards.filter((c) => c.inStock);
  const bestsellers = buyable.filter((c) => c.featured || c.tags.includes("bestseller"));
  const byNew = [...buyable].sort((a, b) => Number(b.tags.includes("new")) - Number(a.tags.includes("new")) || b.createdAt - a.createdAt);
  const house = brands.find((b) => b.isHouse) ?? null;
  const houseItems = house ? cards.filter((c) => c.brandId === house.id) : [];
  const partners = brands.filter((b) => !b.isHouse);
  // House-label drops get their own section, so the generic rail only shows partner-brand launches.
  const soon = cards.filter((c) => c.comingSoon && !c.isHouse);
  const sale = salesWithItems(sales, cards)[0];
  const saleItems = buyable.filter((c) => c.saleName === sale?.name).slice(0, 10);
  const shownCoupons = coupons.filter((c) => isLive(c, now) && (c.usageLimit == null || c.usedCount < c.usageLimit) && c.description).slice(0, 2);
  const quotes = topReviews.filter((r) => r.rating >= 4 && r.body).slice(0, 6);
  const [stories, storyStat] = await Promise.all([homeStories(), storyStats()]);
  const daysLeft = sale ? Math.max(1, Math.ceil((sale.endsAt - now) / 86_400_000)) : 0;

  const saleScope = sale ? (sale.scope === "all" ? "everything" : sale.scope === "category" ? categories.filter((c) => sale.targetIds.includes(c.id) && !(c.parentId && sale.targetIds.includes(c.parentId))).map((c) => c.name.toLowerCase()).join(" and ") || "selected styles" : sale.scope === "brand" ? brands.filter((b) => sale.targetIds.includes(b.id)).map((b) => b.name).join(" and ") || "selected brands" : "selected styles") : "";
  // While a dated campaign runs (lib/promo.ts), its banner replaces the slideshow.
  const promo = activePromo(now);
  // The store is organised Men / Women / Kids, each with its categories (Men → Thermals, Underwear…).
  const groups = (["men", "women", "kids"] as const).map((who) => {
    const ranges = rangesFor(categories, who);
    const live = ranges.filter((r) => !r.comingSoon);
    const ids = idsFor(categories, who);
    const listingPhoto = tilePhoto(cards.filter((p) => ids.has(p.categoryId)));
    // Men and Kids use the store's own banner shots; Women uses the owner's Dollar Ultra women's photo on its own background.
    const banner = who === "men" ? bannerSrc("brands") : who === "kids" ? bannerSrc("kids") : bannerSrc("women");
    // Tiles: the women's banner leaves room above her for slide text, so her tile uses the product photo instead.
    // Tiles show a product photo (the banners are collages with room for words, half empty in a small tile).
    const photo = listingPhoto ?? ranges.find((r) => r.image)?.image ?? banner.tall;
    const brandsIn = [...new Set(cards.filter((p) => ids.has(p.categoryId) && p.inStock).map((p) => p.brandName).filter(Boolean))] as string[];
    return { who, label: WHO_LABEL[who], ranges, live, photo, banner, brandsIn, soon: live.length === 0 };
  }).filter((g) => g.ranges.length > 0);
  const slides: Slide[] = [
    // One slide each for Men, Women and Kids; a group with nothing on sale yet says Coming soon and goes last.
    ...[...groups].sort((a, b) => Number(a.soon) - Number(b.soon)).map((g) => ({
      key: `who-${g.who}`, eyebrow: g.soon ? "Coming soon" : g.live.map((r) => shortRange(r.name)).slice(0, 3).join(" · ") + (g.live.length > 3 ? " & more" : ""), title: g.who === "kids" ? "For kids" : `For ${g.label.toLowerCase()}`,
      text: g.soon ? `${g.ranges.map((r) => r.name).join(", ")}: the same original brands, below MRP.` : `${g.brandsIn.length ? `${g.brandsIn.slice(0, 3).join(", ")}. ` : ""}100% original brands, below MRP.`,
      cta: g.soon ? "Take a look" : `Shop ${g.label.toLowerCase()}`, href: `/${g.who}`,
      ...g.banner, alt: g.who === "kids" ? "Boy in a charcoal thermal top and trouser" : g.who === "women" ? "Woman in a charcoal Dollar Ultra thermal top and bottom" : "Man in a full-sleeve thermal set",
    })),
    ...(sale ? [{
      key: "sale", eyebrow: isOpenEnded(sale.endsAt) ? "On now" : `Ends in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`, title: sale.name,
      text: `${sale.type === "percent" ? `${sale.value}% off` : `${money(sale.value)} off`} ${saleScope}.`, cta: "Shop the sale", href: "/sale",
      ...bannerSrc("sale"), alt: "Man in warm winter wear outdoors in the snow",
    }] : []),
    // The brands slide shares the men's photo, so it only shows when there's no men's slide.
    ...(partners.length > 0 && !groups.some((g) => g.who === "men" && !g.soon) ? [{ key: "brands", eyebrow: `${partners.length} trusted ${partners.length === 1 ? "brand" : "brands"}`, title: "Brands you know",
      text: `${partners.slice(0, 4).map((b) => b.name).join(", ")}${partners.length > 4 ? " and more" : ""}. Genuine stock, one cart.`, cta: "Shop by brand", href: "/brands",
      ...bannerSrc("brands"), alt: "Man in a Dollar Ultra full-sleeve thermal set" }] : []),
    ...(house ? [{ key: "label", eyebrow: houseItems.some((c) => !c.comingSoon) ? "Our own label" : "Coming soon", title: house.name,
      text: house.tagline ?? "Our own label.", cta: houseItems.some((c) => !c.comingSoon) ? "Shop the label" : "Get notified", href: `/brands/${house.slug}`,
      ...bannerSrc("label"), alt: "Man in a plain white hoodie" }] : []),
  ];

  // Make-your-own packs ("3 for ₹499, pick your colours") get their own strip on the home page.
  const packItems = buyable.filter((c) => c.pack).slice(0, 9);
  // The family pack card shows real thermals for men, women and kids (one photo each, a second kids' one).
  const thermals = (who: "men" | "women" | "kids") => { const ids = idsFor(categories, who); return buyable.filter((c) => /thermal/i.test(c.categorySlug) && ids.has(c.categoryId) && c.images[0]); };
  const [tm, tw, tk] = [thermals("men"), thermals("women"), thermals("kids")];
  const familyPhotos = [{ who: "Men", c: tm[0] }, { who: "Women", c: tw[0] }, { who: "Kids", c: tk[0] }, { who: "Kids", c: tk[1] ?? tm[1] }]
    .filter((x) => x.c).map((x) => ({ who: x.who, url: x.c!.images[0].url })).filter((x, i, all) => all.findIndex((y) => y.url === x.url) === i).slice(0, 4);
  const audienceTab = (key: "men" | "women" | "kids", label: string) => {
    const ids = idsFor(categories, key);
    const all = byNew.filter((p) => ids.has(p.categoryId));
    return { label, href: `/${key}`, items: varied(all, 10), count: all.length, all };
  };
  // "All" takes turns between Men, Women and Kids, one of each product family first, so no one range fills it.
  const whoTabs = [audienceTab("men", "Men"), audienceTab("women", "Women"), audienceTab("kids", "Kids")];
  const allItems = interleave([...whoTabs.map((t) => varied(t.all, t.all.length)), byNew], 10);
  const tiers = offerTiers(offers);
  // "Shop by budget": price steps that each hold some, but not all, of what's on sale.
  const budgets = [29900, 49900, 99900].map((max) => ({ max, n: buyable.filter((c) => c.price <= max).length })).filter((b, i, all) => b.n > 0 && b.n < buyable.length && (i === 0 || b.n > all[i - 1].n));
  // Bestsellers only when they'd add styles the grid above doesn't already show.
  // The owner's picks not already shown above (nor anything in the packs strip), one card per product.
  const shownAbove = new Set([...allItems, ...packItems].map((c) => familyOf(c.name)));
  const moreBest = bestsellers.filter((c, i, all) => !shownAbove.has(familyOf(c.name)) && all.findIndex((x) => familyOf(x.name) === familyOf(c.name)) === i).slice(0, 10);
  const launching = categories.filter((c) => c.comingSoon && !c.parentId && !houseItems.some((h) => h.categoryId === c.id));

  return (
    <>
      <JsonLd data={[organization(settings, partners.map((b) => b.name), liveRanges(categories)), website(settings)]} />
      <h1 className="sr-only">{`WonderVastra: 100% original branded ${rangeShort(liveRanges(categories))}, below MRP`}</h1>
      {promo ? <PromoHero promo={promo} cards={cards} extra={offerTiers(offers).at(-1)?.reward.replace(/ off.*$/, "") ?? null} /> : <HeroCarousel slides={slides} winter={settings.winterLook} />}
      <div className="border-b border-line"><PerksBar settings={settings} className="container-x py-3 lg:justify-center" /></div>

      {(tiers.length > 0 || shownCoupons.length > 0) && (
        <section aria-label="Offers" className="border-b border-line bg-sand-soft">
          <div className="container-x py-4">
            <p className="mb-2.5 text-xs text-ink-soft"><b className="mr-1.5 text-[13px] tracking-[0.1em] text-ink uppercase">Extra savings</b>On top of prices already below MRP</p>
            {/* Every offer as the same card: the saving big, then what it takes. Swipe on phones, one row on wide screens. */}
            <div className={`rail lg:grid lg:gap-3 ${tiers.length + shownCoupons.length >= 4 ? "lg:grid-cols-4" : tiers.length + shownCoupons.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {tiers.map((t) => (
                <div key={`${t.minPieces}-${t.minSubtotal}-${t.reward}`} className="flex w-[72%] shrink-0 items-center gap-3 border border-line bg-white px-4 py-3 sm:w-[40%] lg:w-auto" data-testid="offer-card">
                  <span className="font-display shrink-0 text-[2rem] leading-none text-madder">{t.reward.startsWith("Free") ? "Free" : t.reward.replace(/ off.*$/, "")}</span>
                  <span className="min-w-0 text-xs leading-snug text-ink-soft"><b className="block text-sm text-ink">{t.reward.startsWith("Free") ? "Delivery" : "Extra off"}</b>{t.minPieces > 0 ? `${t.label} pieces, mix any styles` : `${t.label} or more`}. Applied in your cart.</span>
                </div>
              ))}
              {shownCoupons.map((c) => (
                <div key={c.id} className="flex w-[72%] shrink-0 items-center justify-between gap-3 border border-line bg-white px-4 py-3 sm:w-[40%] lg:w-auto" data-testid="offer-card">
                  <span className="min-w-0 text-xs leading-snug text-ink-soft"><b className="block text-sm text-ink">{c.description}</b>Use the code at checkout</span>
                  <CopyCode code={c.code} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {groups.length > 0 && (
        <section aria-label="Shop by category" className="container-x pt-8 sm:pt-10" data-testid="category-tiles">
          <SectionTitle title="Shop by category" href="/shop" cta="Shop all" />
          {/* Men / Women / Kids side by side, each with its categories listed underneath (Thermals, Underwear…). */}
          <div className={`grid gap-2 sm:gap-4 ${groups.length >= 3 ? "grid-cols-3" : groups.length === 2 ? "grid-cols-2" : "grid-cols-1 sm:max-w-md"}`}>
            {groups.map((g) => (
              <div key={g.who} data-testid={`group-${g.who}`}>
                <Link href={`/${g.who}`} className="group relative block aspect-[3/4] overflow-hidden bg-wine sm:aspect-[4/5] lg:aspect-square" aria-label={`Shop ${g.label.toLowerCase()}${g.soon ? ", coming soon" : ""}`}>
                  {/* No photo yet (a group with only a Coming soon range): the plain wine tile still reads well. */}
                  {g.photo && <Image src={g.photo} alt="" fill sizes={groups.length >= 3 ? "(max-width:640px) 33vw, 30vw" : "(max-width:640px) 50vw, 45vw"} className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />}
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  {g.soon && <span className="absolute top-2 left-2 bg-gold-light px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-wine uppercase sm:text-xs">Coming soon</span>}
                  <span className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-6">
                    <span className="font-display block text-2xl leading-[0.95] sm:text-5xl lg:text-6xl">{g.label}</span>
                    <span className="mt-2 hidden items-center gap-1 text-xs font-bold tracking-[0.1em] uppercase underline underline-offset-4 sm:inline-flex">Shop {g.label.toLowerCase()} <ArrowRight size={14} aria-hidden /></span>
                  </span>
                </Link>
                <ul className="mt-1 sm:mt-2">
                  {g.ranges.map((r) => (
                    <li key={r.id}>
                      <Link href={rangeHref(r.slug, g.who, [r.audience])} className="flex min-h-10 items-center justify-between gap-1 border-b border-line py-1.5 text-[13px] font-semibold hover:text-madder sm:text-sm">
                        <span className="min-w-0 leading-tight">{shortRange(r.name)}{r.comingSoon && <span className="ml-1 text-[11px] font-normal text-ink-soft">Soon</span>}</span>
                        <ChevronRight size={15} aria-hidden className="shrink-0 text-ink-soft" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Packs together, right after the categories: the family thermal pack first, then make-your-own packs. */}
      {(packItems.length > 0 || familyPhotos.length > 0) && (
        <section aria-label="Make your own pack" className="mt-8 bg-gold-soft py-8 sm:mt-12 sm:py-10" data-testid="pack-strip">
          {/* Wide screens: the heading beside the cards, so a few cards don't leave half the row empty. */}
          <div className={`container-x ${packItems.length + 1 <= 4 ? "lg:grid lg:grid-cols-[17rem_1fr] lg:items-start lg:gap-10" : ""}`}>
            <div>
              <SectionTitle title="Make your own pack" />
              <p className="-mt-2 mb-4 text-sm text-ink-soft">Build a thermal pack for the whole family, or pick how many and a colour for each piece. The more you take, the less each one costs.</p>
            </div>
            <div className={`grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 ${packItems.length + 1 <= 4 ? colsFor(packItems.length + 1) : "lg:grid-cols-5"}`}>
              {familyPhotos.length > 0 && (
                <article className="group relative flex min-w-0 flex-col" data-testid="family-pack-cta">
                  <Link href="/family-pack" aria-label="Build a family thermal pack" className="relative block aspect-[4/5] overflow-hidden bg-sand">
                    <span className={`grid h-full gap-0.5 ${familyPhotos.length > 2 ? "grid-cols-2 grid-rows-2" : "grid-cols-1"}`}>
                      {familyPhotos.map((f) => (
                        <span key={f.url} className="relative overflow-hidden">
                          <Image src={f.url} alt="" fill sizes="(max-width:640px) 25vw, 12vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                          <span className="absolute bottom-1 left-1 bg-white/90 px-1.5 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase">{f.who}</span>
                        </span>
                      ))}
                    </span>
                    <span className="absolute top-2 left-2 bg-madder px-2 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase">Whole family</span>
                  </Link>
                  <p className="mt-2 text-[11px] font-bold tracking-[0.08em] text-ink-soft uppercase">Thermals</p>
                  <Link href="/family-pack" className="text-sm leading-snug font-semibold hover:underline">Family Thermal Pack</Link>
                  <p className="mt-1 text-xs text-ink-soft">A thermal and size for each person, kids and adults. More pieces, more extra off.</p>
                  <Link href="/family-pack" className="btn btn-primary btn-sm mt-2 self-start">Build yours <ArrowRight size={14} aria-hidden /></Link>
                </article>
              )}
              {packItems.map((p) => <ProductCard key={p.id} p={p} wished={wished.includes(p.id)} />)}
            </div>
          </div>
        </section>
      )}
      {budgets.length > 1 && (
        <section aria-label="Shop by budget" className="container-x pt-8 sm:pt-10" data-testid="budget-tiles">
          <h2 className="mb-4 text-[2rem] sm:text-5xl">Shop by budget</h2>
          <div className={`grid gap-2 sm:gap-3 ${budgets.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {budgets.map((b) => (
              <Link key={b.max} href={`/shop?max=${b.max}&sort=price_asc`} className="group flex flex-col justify-between border border-ink px-3 py-3 transition-colors hover:bg-ink hover:text-white sm:flex-row sm:items-end sm:px-5 sm:py-5">
                <span><span className="block text-[11px] font-bold tracking-[0.1em] text-ink-soft uppercase group-hover:text-white/70">Under</span><span className="font-display block text-3xl leading-none sm:text-5xl">{money(b.max + 100).replace(/\.00$/, "")}</span></span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold sm:mt-0">{b.n} styles <ArrowRight size={14} aria-hidden /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
      {/* One grid with a tab per range: fills the screen while each range has only a few styles. */}
      <RangeGrid title="New & popular" wished={wished} tabs={[
        { label: "All", href: "/shop", items: allItems, count: buyable.length },
        ...whoTabs.map(({ all: _all, ...t }) => t),
      ]} />
      {/* Customer stories the owner picked in admin (or the best order reviews until then), right after the products. */}
      {(stories.length > 0 || quotes.length > 0) && <StoriesCarousel stats={storyStat} stories={stories.length ? stories : quotes.map((r) => ({ id: r.id, name: r.name, city: null, rating: r.rating, title: null, body: r.body!, product: null, productSlug: null, photo: null, boughtAt: "order" as const }))} />}

      {partners.length > 0 && (
        <section className="container-x pt-8 sm:pt-12" aria-label="Shop by brand">
          <SectionTitle title="Shop by brand" href="/brands" cta="All brands" />
          <div className="rail lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-3" style={{ "--n": Math.min(5, partners.length + (house ? 1 : 0)) } as React.CSSProperties}>
            {[...(house ? [house] : []), ...partners].slice(0, 10).map((b) => (
              <div key={b.id} className="w-[42%] shrink-0 sm:w-[28%] lg:w-auto"><BrandTile brand={b} photo={b.image ?? tilePhoto(cards.filter((c) => c.brandId === b.id && c.inStock)) ?? undefined} /></div>
            ))}
          </div>
        </section>
      )}
      {/* Ranges launching next with nothing listed yet (ticked "Show as Coming soon" in admin). */}
      <ComingSoonBand categories={launching.filter((c) => c.productCount === 0)} whatsappGroupUrl={settings.whatsappGroupUrl} />

      {/* "Our picks": the owner's featured items (not sales figures, so no "bestseller" claim). */}
      {moreBest.length >= 4 && <ProductRail title="Our picks" href="/shop" products={moreBest} wished={wished} />}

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

      <ShopWithConfidence settings={settings} brands={partners.map((b) => b.name)} />
      <WhatsAppGroupBand url={settings.whatsappGroupUrl} />
    </>
  );
}
