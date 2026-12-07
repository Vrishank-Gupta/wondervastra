import { colsFor } from "@/lib/utils";
import type { Metadata } from "next";
import { activePromo } from "@/lib/promo";
import { PromoHero } from "@/components/store/promo-hero";
import { Tag } from "lucide-react";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { Countdown } from "@/components/store/countdown";
import { filtersFromParams, Listing } from "@/components/store/listing";
import { CopyCode } from "@/components/store/copy-code";
import { getAllCards, getLiveOffers, getLiveSales, salesWithItems } from "@/lib/catalog";
import { isLive, isOpenEnded, offerTiers, saleLabel } from "@/lib/pricing";
import { money } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const name = activePromo()?.name ?? "Winter Sale";
  const promo = activePromo();
  return {
    title: name,
    description: `${name} on every listing: original branded clothing below MRP, extra savings when you pick more pieces, and free delivery across Delhi NCR at WonderVastra.${promo ? ` ${promo.ends}.` : ""}`,
    alternates: { canonical: "/sale", types: { "text/markdown": "/sale.md" } },
    ...(promo ? { openGraph: { images: [{ url: promo.poster, width: 1080, height: 1350, alt: promo.alt }] } } : {}),
  };
}

export default async function SalePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [cards, allSales, offers, coupons] = await Promise.all([
    getAllCards(), getLiveSales(), getLiveOffers(),
    db.select().from(schema.coupons).where(eq(schema.coupons.active, true)).orderBy(desc(schema.coupons.createdAt)),
  ]);
  const now = Date.now();
  const sales = salesWithItems(allSales, cards);
  const shown = coupons.filter((c) => isLive(c, now) && (c.usageLimit == null || c.usedCount < c.usageLimit) && c.description);
  const onOffer = cards.filter((c) => c.discountPct > 0);
  const maxOff = Math.max(0, ...cards.map((c) => c.discountPct));
  const promo = activePromo(now);
  return (
    <>
      {promo && <PromoHero promo={promo} cards={cards} extra={offerTiers(offers).at(-1)?.reward.replace(/ off.*$/, "") ?? null} heading="h1" />}
      <div className="bg-madder text-white">
        <div className="container-x py-8 sm:py-12">
          {promo
            ? <p className="max-w-2xl text-white/90">On every listing: {maxOff > 0 ? <>up to <b>{maxOff}% below MRP</b>, </> : null}with extra savings when you pick more pieces. Free delivery on every order.</p>
            : <>
              <h1 className="text-6xl sm:text-8xl">Winter Sale</h1>
              <p className="mt-2 max-w-2xl text-white/90">On every listing: {maxOff > 0 ? <>up to <b>{maxOff}% below MRP</b>, </> : null}with extra savings when you pick more pieces. Free delivery on every order.</p>
            </>}
          <div className={`mt-5 grid gap-3 md:grid-cols-2 ${colsFor(sales.length)}`}>
            {sales.map((s) => (
              <div key={s.id} className="flex bg-white text-ink flex-col gap-2 p-4">
                <p className="font-display text-2xl">{s.name}</p>
                <p className="text-sm text-ink-soft">{saleLabel(s).replace("Special prices", "Special prices on")} selected styles</p>
                {!isOpenEnded(s.endsAt) && <Countdown endsAt={s.endsAt} />}
              </div>
            ))}
            {offers.filter((o) => o.type !== "free_shipping").map((o) => (
              <div key={o.id} className="flex bg-white text-ink items-center gap-3 p-4"><Tag size={18} strokeWidth={1.5} aria-hidden className="shrink-0" /><div><p className="font-semibold">{o.name}</p><p className="text-xs text-ink-soft">{o.minPieces ? `Pick any ${o.minPieces} pieces. Applied automatically in your cart` : `Applied automatically on carts above ${money(o.minSubtotal)}`}</p></div></div>
            ))}
            {shown.map((c) => (
              <div key={c.id} className="flex bg-white text-ink items-center justify-between gap-3 p-4">
                <div><p className="font-semibold">{c.description}</p><p className="text-xs text-ink-soft">{c.minSubtotal ? `On orders above ${money(c.minSubtotal)}` : "Enter the code at checkout"}</p></div>
                <CopyCode code={c.code} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container-x py-6"><Listing cards={onOffer} filters={filtersFromParams(await searchParams)} empty={{ title: "No sale items right now", text: "The offers above still apply to everything in the store." }} /></div>
    </>
  );
}
