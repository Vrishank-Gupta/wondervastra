import { rangesFor, WHO_LABEL } from "@/lib/ranges";
import Link from "next/link";
import { BadgeCheck, Clock, CreditCard, Mail, MapPin, MessageCircle, Phone, RotateCcw, Truck, Users } from "lucide-react";
import { business } from "@/lib/business";
import { perks } from "@/lib/perks";
import { delhiveryConfigured } from "@/lib/delhivery";
import type { StoreSettings } from "@/lib/settings";
import { capabilities, paymentLine } from "@/lib/capabilities";
import { areaLabel } from "@/lib/delivery-area";
import { waLink } from "@/lib/utils";
import { Logo } from "../brand-logo";

export function WhatsAppFab({ number }: { number: string }) {
  if (!number) return null;
  return (
    <a
      href={waLink(number, "Hi WonderVastra, I have a question.")}
      target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-20 z-20 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 md:bottom-6 no-print"
    >
      <MessageCircle size={22} aria-hidden />
    </a>
  );
}

export function TrustStrip({ settings }: { settings: StoreSettings }) {
  const online = capabilities().onlinePayments;
  const items = [
    { icon: CreditCard, title: online ? "Secure payment" : "Easy payment", text: paymentLine(online, settings.codEnabled).replace(/ available$/, "") },
    perks(settings).fastShipping
      ? { icon: Truck, title: perks(settings).shipping, text: `Free delivery across ${areaLabel(settings)} in ${settings.deliveryDaysMin}–${settings.deliveryDaysMax} days` }
      : areaLabel(settings) === "India"
        ? { icon: Truck, title: "Free delivery", text: `Delivered in ${settings.deliveryDaysMin}–${settings.deliveryDaysMax} days` }
        : { icon: Truck, title: `Delivering in ${areaLabel(settings)}`, text: `Arrives in ${settings.deliveryDaysMin}–${settings.deliveryDaysMax} days` },
    { icon: BadgeCheck, title: "100% original brands", text: "Bought direct from the brands" },
    { icon: RotateCcw, title: `${settings.returnWindowDays}-day returns`, text: "Free pickup, refund to your payment method" },
  ];
  return (
    <section aria-label="Why shop with us" className="bg-sand-soft">
      <div className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-7 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="flex items-center gap-3">
            <i.icon size={26} strokeWidth={1.75} aria-hidden className="shrink-0" />
            <div><p className="text-[13px] font-bold tracking-[0.04em] uppercase">{i.title}</p><p className="text-xs text-ink-soft">{i.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer({ categories, settings }: { categories: { id: string; name: string; slug: string; comingSoon?: boolean; parentId?: string | null; audience?: string | null }[]; settings: StoreSettings }) {
  // Men / Women / Kids, the way the menu and home page organise the store.
  const groups = (["men", "women", "kids"] as const).map((w) => ({ w, ranges: rangesFor(categories, w) })).filter((g) => g.ranges.length > 0);
  const h = "mb-4 text-xs font-bold tracking-[0.14em] text-white uppercase";
  const a = "inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white md:min-h-0";
  const b = business(settings);
  return (
    <footer className="mt-14 bg-wine text-white no-print">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <p aria-label="WonderVastra"><Logo onDark size="lg" /></p>
          <p className="mt-3 max-w-xs text-sm text-white/70">{settings.tagline}</p>
          <ul className="mt-5 space-y-0 text-sm md:space-y-2" aria-label="Customer support">
            {b.phone && <li><a className={`${a} inline-flex min-h-10 items-center gap-2`} href={`tel:${b.tel}`}><Phone size={16} aria-hidden /> {b.phone}</a></li>}
            {b.email && <li><a className={`${a} inline-flex min-h-10 items-center gap-2`} href={`mailto:${b.email}`}><Mail size={16} aria-hidden /> {b.email}</a></li>}
            {b.hours && <li className="inline-flex items-center gap-2 text-white/55"><Clock size={16} aria-hidden /> {b.hours}</li>}
            {b.address && <li className="flex items-start gap-2 text-white/55"><MapPin size={16} aria-hidden className="mt-0.5 shrink-0" /> <span>{b.address}, India</span></li>}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {settings.whatsappGroupUrl && <a className="btn btn-sm border-[#25D366] bg-[#25D366] text-ink hover:bg-white" href={settings.whatsappGroupUrl} target="_blank" rel="noreferrer"><Users size={15} aria-hidden /> Join our WhatsApp group</a>}
            {settings.instagramUrl && <a className="btn btn-sm border-white/40 text-white hover:bg-white hover:text-ink" href={settings.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>}
            {settings.facebookUrl && <a className="btn btn-sm border-white/40 text-white hover:bg-white hover:text-ink" href={settings.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>}
          </div>
        </div>
        <div>
          <h2 className={h} style={{ fontStretch: "100%" }}>Shop</h2>
          <ul className="space-y-0 text-sm md:space-y-2.5">
            {groups.map((g) => <li key={g.w}><Link className={a} href={`/${g.w}`}>{WHO_LABEL[g.w]}</Link>{g.ranges.every((r) => r.comingSoon) && <span className="ml-1.5 text-[11px] text-white/45">· soon</span>}</li>)}
            <li><Link className={a} href="/shop">Shop all</Link></li>
            <li><Link className={a} href="/brands">All brands</Link></li>
            <li><Link className={a} href="/sale">Sale & offers</Link></li>
          </ul>
        </div>
        <div>
          <h2 className={h} style={{ fontStretch: "100%" }}>Help</h2>
          <ul className="space-y-0 text-sm md:space-y-2.5">
            <li><Link className={a} href="/track">Track your order</Link></li>
            <li><Link className={a} href="/info/faq">FAQs</Link></li>
            <li><Link className={a} href="/guides">Size & buying guides</Link></li>
            <li><Link className={a} href="/info/shipping-policy">Shipping</Link></li>
            <li><Link className={a} href="/info/returns-policy">Returns & refunds</Link></li>
            <li><Link className={a} href="/info/contact">Contact us</Link></li>
            <li><Link className={a} href="/feedback">Share your feedback</Link></li>
          </ul>
        </div>
        <div>
          <h2 className={h} style={{ fontStretch: "100%" }}>About</h2>
          <ul className="space-y-0 text-sm md:space-y-2.5">
            <li><Link className={a} href="/info/about">About us</Link></li>
            <li><Link className={a} href="/info/privacy-policy">Privacy policy</Link></li>
            <li><Link className={a} href="/info/terms">Terms of use</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-x border-b border-white/10 pt-5 pb-4 text-xs text-white/60" data-testid="we-accept">
          We accept {[capabilities().onlinePayments && "UPI, cards, netbanking & wallets", settings.codEnabled && "cash on delivery"].filter(Boolean).join(" and ") || "UPI and cards (opening soon)"}.{delhiveryConfigured() ? " Shipped with Delhivery, tracked to your door." : ""}
        </p>
        <p className="container-x py-5 text-xs text-white/50">© {new Date().getFullYear()} {b.name}{b.tradingAs ? ` (${b.tradingAs})` : ""}.{b.gstin ? ` GSTIN ${b.gstin}.` : ""}{capabilities().razorpay ? " Payments secured by Razorpay." : ""}</p>
      </div>
    </footer>
  );
}
