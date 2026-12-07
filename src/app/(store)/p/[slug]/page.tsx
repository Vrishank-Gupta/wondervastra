import { siblingsOf } from "@/lib/siblings";
import { familyOf, varied } from "@/lib/variety";
import { cheapestSet } from "@/lib/sets";
import { abs, breadcrumbs, faqPage, JsonLd, returnPolicy, shippingDetails } from "@/lib/seo";
import { guideProducts } from "@/lib/guides";
import { metaDescription, productFaq } from "@/lib/product-facts";
import { activePromo } from "@/lib/promo";
import { business } from "@/lib/business";
import { ShopWithConfidence } from "@/components/store/trust";
import { capabilities } from "@/lib/capabilities";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Star } from "lucide-react";
import { ProductDetail } from "@/components/store/product-detail";
import { ProductGrid } from "@/components/store/product-grid";
import { RecentlyViewed } from "@/components/store/recently-viewed";
import { wishedIds } from "@/components/store/listing";
import { getActiveCategories, getAllCards, getLiveOffers, getProductBySlug } from "@/lib/catalog";
import { whoOf, WHO_LABEL } from "@/lib/ranges";
import { PRODUCT_REDIRECTS } from "@/lib/slug-redirects";
import { readyPackPieces } from "@/lib/combos";
import { areaLabel } from "@/lib/delivery-area";
import { offerTiers } from "@/lib/pricing";
import { formatDate, money } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { siteUrl, withBrand } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ size?: string; pick?: string }> };

/** Rich previews are what make shared links convert on WhatsApp and Instagram. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await getProductBySlug(slug);
  if (!d) return { title: "Not found" };
  const { product: p, images, variants, brand } = d;
  const set = cheapestSet(variants);
  const price = set ? set.price : variants.length ? Math.min(...variants.map((v) => v.price)) : p.price;
  const fullName = withBrand(p.name, brand?.name);
  // Sold only in packs (Pick any 3): the title gives the pack price, not a single piece's, which can't be bought.
  const pack = (p.minPieces ?? 1) > 1 && p.packs?.length ? [...p.packs].sort((a, b) => a.pieces - b.pieces)[0] : null;
  const title = p.seoTitle || `${fullName} · ${pack ? `${pack.pieces} for ${money(pack.price)}` : set ? `Set ${money(price)}` : money(price)}`;
  // The admin's own text wins; otherwise a description written from the listing's live prices, sizes and fabric.
  const facts = p.seoDescription ? null : (await guideProducts(p.slug))[0];
  const description = p.seoDescription || (facts ? metaDescription(facts, await getSettings()) : p.shortDescription) || `Shop ${fullName} at WonderVastra.`;
  return {
    title, description, alternates: { canonical: `/p/${p.slug}`, types: { "text/markdown": `/p/${p.slug}.md` } },
    openGraph: { title, description, type: "website", url: `/p/${p.slug}`, images: images[0] ? [{ url: `/api/og/${p.id}`, width: 1200, height: 630, alt: p.name }] : undefined },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = (await searchParams) ?? {};
  const d = await getProductBySlug(slug);
  if (!d && PRODUCT_REDIRECTS[slug]) permanentRedirect(`/p/${PRODUCT_REDIRECTS[slug]}`);
  if (!d) notFound();
  const { product: p, images, variants, category, brand, reviews } = d;
  const isCombo = Boolean(p.packs?.length) || variants.some((v) => readyPackPieces(v.option2) != null);
  const [settings, cards, wished, offers, [facts]] = await Promise.all([getSettings(), getAllCards(), wishedIds(), getLiveOffers(), guideProducts(p.slug)]);
  const faq = facts ? productFaq(facts, settings, { returnable: p.returnable }) : [];
  // Other products, not this one's other colours, ages or packs (they're in its row of links already).
  const fam = familyOf(p.name);
  const others = cards.filter((c) => c.id !== p.id && c.inStock && familyOf(c.name) !== fam);
  const related = varied([...others.filter((c) => c.categoryId === p.categoryId), ...others.filter((c) => c.categoryId !== p.categoryId && c.brandId === p.brandId), ...others], 40)
    .filter((c, i, all) => all.findIndex((x) => x.id === c.id) === i).slice(0, 4);
  const sameBrand = brand ? varied(others.filter((c) => c.brandId === brand.id && c.categoryId !== p.categoryId && !related.some((r) => r.id === c.id)), 4) : [];
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;
  const minPrice = variants.length ? Math.min(...variants.map((v) => v.price)) : p.price;

  const maxPrice = variants.length ? Math.max(...variants.map((v) => v.price)) : p.price;
  const fullName = withBrand(p.name, brand?.name);
  const packOnly = p.packs?.length && p.minPieces > 1 ? [...p.packs].sort((a, b) => a.pieces - b.pieces)[0] : null;
  // Sub-categories show their main category in the trail: Shop / Men's Socks / Ankle socks.
  const liveCats = await getActiveCategories();
  const parentCat = category?.parentId ? liveCats.find((c) => c.id === category.parentId) ?? null : null;
  // …and the Men / Women / Kids group first: Men / Men's Thermals / product.
  const who = whoOf(liveCats.find((c) => c.id === category?.id));
  const url = `${siteUrl()}/p/${p.slug}`;
  const inStock = !p.comingSoon && !p.forceOutOfStock && variants.some((v) => v.stock > 0);
  const saleEnds = variants.find((v) => v.saleEndsAt)?.saleEndsAt;
  const colours = [...new Set(variants.map((v) => v.option2).filter((c) => c !== "Default"))];
  const sizes = [...new Set(variants.map((v) => v.option1).filter((x) => x !== "Free size"))];
  const offer = {
    priceCurrency: "INR", url, itemCondition: "https://schema.org/NewCondition",
    availability: p.comingSoon ? "https://schema.org/PreOrder" : inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    ...(saleEnds ? { priceValidUntil: new Date(saleEnds).toISOString().slice(0, 10) } : {}),
    seller: { "@id": `${siteUrl()}/#store` },
    shippingDetails: shippingDetails(settings, p.deliveryMode === "free" ? 0 : p.deliveryCharge),
    ...(p.returnable ? { hasMerchantReturnPolicy: returnPolicy(settings) } : {}),
  };
  const jsonLd = [{
    "@context": "https://schema.org", "@type": "Product", "@id": `${url}#product`, name: fullName, url,
    description: [p.shortDescription, p.description?.replace(/\n+/g, " ").replace(/\s*•\s*/g, "; ")].filter(Boolean).join(" ") || undefined,
    ...(facts?.features.length ? { additionalProperty: facts.features.map((f) => ({ "@type": "PropertyValue", name: "Feature", value: f })) } : {}),
    image: images.map((i) => abs(i.url)),
    sku: variants[0]?.sku ?? p.id, mpn: p.id,
    brand: { "@type": "Brand", name: brand?.name ?? "WonderVastra" },
    category: category?.name, material: p.material ?? undefined,
    ...(colours.length ? { color: colours.join(", ") } : {}), ...(sizes.length ? { size: sizes.join(", ") } : {}),
    audience: p.tags.includes("baby") || p.tags.includes("boys") || p.tags.includes("girls") || p.tags.includes("kids")
      ? { "@type": "PeopleAudience", suggestedMinAge: p.tags.includes("baby") ? 0 : 2, suggestedMaxAge: p.tags.includes("baby") ? 2 : 14, ...(p.tags.includes("boys") && !p.tags.includes("girls") ? { suggestedGender: "male" } : p.tags.includes("girls") && !p.tags.includes("boys") ? { suggestedGender: "female" } : {}) }
      : undefined,
    // A pack-only listing can't be bought as one piece: its price is the smallest pack's.
    offers: packOnly
      ? { "@type": "Offer", price: (packOnly.price / 100).toFixed(2), eligibleQuantity: { "@type": "QuantitativeValue", value: packOnly.pieces, unitText: "pieces" }, ...offer }
      : minPrice === maxPrice
      ? { "@type": "Offer", price: (minPrice / 100).toFixed(2), ...offer }
      : { "@type": "AggregateOffer", lowPrice: (minPrice / 100).toFixed(2), highPrice: (maxPrice / 100).toFixed(2), offerCount: variants.length, ...offer },
    ...(reviews.length ? {
      aggregateRating: { "@type": "AggregateRating", ratingValue: avg.toFixed(1), reviewCount: reviews.length },
      review: reviews.slice(0, 5).map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, reviewRating: { "@type": "Rating", ratingValue: r.rating }, reviewBody: r.body ?? undefined })),
    } : {}),
  }, ...(faq.length ? [faqPage(faq)] : []), breadcrumbs([{ name: "Home", path: "/" }, ...(who ? [{ name: WHO_LABEL[who], path: `/${who}` }] : []), ...(parentCat ? [{ name: parentCat.name, path: `/c/${parentCat.slug}` }] : []), ...(category ? [{ name: category.name, path: `/c/${category.slug}` }] : [{ name: "Shop", path: "/shop" }]), { name: fullName, path: `/p/${p.slug}` }])];

  return (
    <div className="container-x py-4 sm:py-6">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="mb-3 truncate text-xs font-medium text-ink-soft">
        {who ? <Link href={`/${who}`} className="-my-2 inline-block py-2 hover:underline">{WHO_LABEL[who]}</Link> : <Link href="/shop" className="-my-2 inline-block py-2 hover:underline">Shop</Link>}{parentCat && <> / <Link href={`/c/${parentCat.slug}`} className="hover:underline">{parentCat.name}</Link></>}{category && <> / <Link href={`/c/${category.slug}`} className="hover:underline">{category.name}</Link></>} / <span>{p.name}</span>
      </nav>
      <ProductDetail
        brand={brand ? { name: brand.name, slug: brand.slug, isHouse: brand.isHouse, logo: brand.logo } : null}
        product={{
          id: p.id, name: p.name, slug: p.slug, shortDescription: p.shortDescription, description: p.description, material: p.material, care: p.care, sizeGuide: p.sizeGuide, sizeChart: p.sizeChart, sizeHeights: p.sizeHeights ?? {},
          option1Label: p.option1Label, option2Label: p.option2Label, deliveryMode: p.deliveryMode, deliveryCharge: p.deliveryCharge, codAllowed: p.codAllowed, returnable: p.returnable,
          showStockCount: p.showStockCount, lowStockThreshold: p.lowStockThreshold, maxPerOrder: p.maxPerOrder, maxPerCustomer: p.maxPerCustomer, forceOutOfStock: p.forceOutOfStock, comingSoon: p.comingSoon, launchNote: p.launchNote,
          minPieces: p.minPieces, comboAbove: p.comboAbove, packs: p.packs ?? [],
        }}
        images={images.map((i) => ({ url: i.url, alt: i.alt, forOption: i.forOption }))}
        variants={variants}
        rating={{ avg, count: reviews.length }}
        wished={wished.includes(p.id)}
        settings={{ codEnabled: settings.codEnabled, codFee: settings.codFee, codMaxOrder: settings.codMaxOrder, seller: (() => { const b = business(settings); return { name: b.name, place: b.address, phone: b.phone, tel: b.tel }; })(), onlinePayments: capabilities().onlinePayments, dispatchDays: settings.dispatchDays, deliveryDaysMin: settings.deliveryDaysMin, deliveryDaysMax: settings.deliveryDaysMax, returnWindowDays: settings.returnWindowDays, deliveryArea: areaLabel(settings), areaRestricted: Boolean(settings.deliveryPincodes.trim()) }}
        // Combos (make-your-own packs, ready-made "Pack of 4") are at a combo price: no further offers, only free delivery.
        tiers={isCombo ? offerTiers(offers).filter((t) => t.reward.startsWith("Free")) : offerTiers(offers)}
        combo={isCombo}
        siblings={siblingsOf(p, cards)}
        promo={(() => { const x = activePromo(); return x ? { name: x.name, endsAt: x.endsAt, ends: x.ends } : null; })()}
        initial={{ size: typeof sp.size === "string" ? sp.size : undefined, pick: typeof sp.pick === "string" ? sp.pick : undefined }}
      />

      {reviews.length > 0 && (
        <section id="reviews" className="mt-12 scroll-mt-24">
          <h2 className="text-3xl">Buyer reviews</h2>
          <p className="mt-1 flex items-center gap-1 font-medium"><Star size={18} className="fill-ink text-ink" aria-hidden />{avg.toFixed(1)} out of 5 · {reviews.length} verified {reviews.length === 1 ? "buyer" : "buyers"}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {reviews.map((r) => (
              <article key={r.id} className="card p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{r.name}</p>
                  <span className="flex" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className={i < r.rating ? "fill-ink text-ink" : "text-ink/25"} aria-hidden />)}</span>
                </div>
                {r.body && <p className="mt-1 text-sm text-ink-soft">{r.body}</p>}
                <p className="mt-2 text-xs text-ink-soft">Verified purchase · {formatDate(r.createdAt)}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section id="questions" className="mt-12 scroll-mt-24" aria-labelledby="questions-h">
          <h2 id="questions-h" className="text-3xl">Questions about this product</h2>
          <div className="mt-4 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {faq.map((x) => (
              <div key={x.q}>
                <h3 className="font-semibold">{x.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {!p.comingSoon && <ShopWithConfidence settings={settings} brands={brand && !brand.isHouse ? [brand.name] : []} compact />}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-3xl">You might also like</h2>
          <ProductGrid products={related} wished={wished} />
        </section>
      )}
      {sameBrand.length > 0 && brand && (
        <section className="mt-12">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="text-3xl">More from {brand.name}</h2>
            <Link href={`/brands/${brand.slug}`} className="-my-3 inline-flex min-h-11 items-center text-xs font-bold tracking-[0.1em] uppercase underline underline-offset-4">View all</Link>
          </div>
          <ProductGrid products={sameBrand} wished={wished} />
        </section>
      )}
      <RecentlyViewed currentId={p.id} />
    </div>
  );
}
