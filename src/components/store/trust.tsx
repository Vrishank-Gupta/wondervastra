import { colsFor } from "@/lib/utils";
import { BadgeCheck, Banknote, FileText, Lock, MessageCircle, PackageCheck, RotateCcw, Truck } from "lucide-react";
import { business } from "@/lib/business";
import { capabilities } from "@/lib/capabilities";
import { delhiveryConfigured } from "@/lib/delhivery";
import { areaLabel } from "@/lib/delivery-area";
import { perks } from "@/lib/perks";
import type { StoreSettings } from "@/lib/settings";

/**
 * Reasons to trust the store, each shown only while it's true for this store's settings and connections:
 * no invented reviews, counts or awards. PerksBar is the compact row for the home page and listings;
 * ShopWithConfidence is the fuller block for the home and product pages.
 */

/** One quiet line of promises under a page heading: small icons, muted text, the two strongest in ink. */
export function PerksBar({ settings, className = "" }: { settings: StoreSettings; className?: string }) {
  const p = perks(settings);
  const items = [
    p.fastShipping && { icon: PackageCheck, text: p.shipping, strong: true },
    p.cod && { icon: Banknote, text: "Cash on delivery", strong: true },
    { icon: Truck, text: "Free delivery" },
    settings.returnWindowDays > 0 && { icon: RotateCcw, text: `${settings.returnWindowDays}-day free-pickup returns` },
    { icon: BadgeCheck, text: "100% original" },
  ].filter(Boolean) as { icon: typeof Truck; text: string; strong?: boolean }[];
  return (
    // On phones the row scrolls sideways: a fade at the right edge shows there's more.
    <ul aria-label="Why shop with us" className={`scrollbar-none flex items-center gap-x-5 overflow-x-auto text-[13px] [mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:[mask-image:none] ${className}`} data-testid="perks">
      {items.map((i) => (
        <li key={i.text} className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap ${i.strong ? "font-semibold text-ink" : "text-ink-soft"}`}>
          <i.icon size={15} strokeWidth={1.75} aria-hidden className={i.strong ? "text-pine" : ""} />{i.text}
        </li>
      ))}
    </ul>
  );
}

export function ShopWithConfidence({ settings, brands, compact = false }: { settings: StoreSettings; brands: string[]; compact?: boolean }) {
  const p = perks(settings);
  const b = business(settings);
  const caps = capabilities();
  const brandText = brands.length ? brands.join(", ").replace(/, ([^,]*)$/, " & $1") : "the brands";
  const points = [
    { icon: BadgeCheck, title: "100% original", text: `Bought directly from ${brandText}, sealed in the brand's own pack with its MRP. Never copies.` },
    caps.onlinePayments && { icon: Lock, title: "Secure payment", text: "UPI, cards and netbanking through Razorpay. We never see or store your card or UPI details." },
    p.cod && { icon: Banknote, title: "Cash on delivery", text: `Pay in cash when the parcel reaches you${settings.codFee > 0 ? ` (₹${Math.round(settings.codFee / 100)} handling fee)` : ""}.` },
    { icon: PackageCheck, title: p.shipping, text: `${delhiveryConfigured() ? "Shipped with Delhivery" : "Shipped by courier"}, with a tracking link the moment it leaves us. Free delivery across ${areaLabel(settings)}.` },
    settings.returnWindowDays > 0 && { icon: RotateCcw, title: `${settings.returnWindowDays}-day easy returns`, text: "Unused item not right? Start a return from your order page and we pick it up for free." },
    b.gstin && { icon: FileText, title: "GST invoice", text: `A proper tax invoice with every order. GSTIN ${b.gstin}.` },
  ].filter(Boolean) as { icon: typeof Truck; title: string; text: string }[];
  return (
    <section aria-labelledby="confidence" className={compact ? "mt-10" : "container-x pt-12 sm:pt-16"} data-testid="shop-with-confidence">
      <h2 id="confidence" className={compact ? "text-2xl" : "text-3xl sm:text-4xl"}>Shop with confidence</h2>
      {/* On the home page, two across on phones (icon over text) so the five promises don't fill several screens. */}
      <div className={`mt-4 grid gap-2 sm:gap-3 ${compact ? "sm:grid-cols-2" : `grid-cols-2 ${colsFor(points.length, 5)}`}`}>
        {points.map((x) => (
          <div key={x.title} className={`flex gap-3 border border-line bg-white ${compact ? "p-4" : "flex-col p-3 sm:flex-row sm:p-4"}`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-pine-soft text-pine"><x.icon size={20} aria-hidden /></span>
            <div><p className="font-bold">{x.title}</p><p className={`mt-0.5 leading-snug text-ink-soft ${compact ? "text-sm" : "text-xs sm:text-sm"}`}>{x.text}</p></div>
          </div>
        ))}
      </div>
      {(b.phone || b.email) && (
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 bg-sand-soft px-4 py-3 text-sm">
          <MessageCircle size={16} aria-hidden className="shrink-0" />
          <b>Questions? Talk to a real person:</b>
          {b.phone && <a className="inline-block py-2 font-semibold underline underline-offset-2" href={`tel:${b.tel}`}>{b.phone}</a>}
          {b.phone && b.email && <span className="text-ink-soft">or</span>}
          {b.email && <a className="inline-block py-2 font-semibold underline underline-offset-2" href={`mailto:${b.email}`}>{b.email}</a>}
          <span className="text-ink-soft">{[b.hours, b.address && `based in ${b.address}`].filter(Boolean).join(" · ")}</span>
        </p>
      )}
    </section>
  );
}
