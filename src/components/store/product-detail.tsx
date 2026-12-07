"use client";
import Link from "next/link";
import { readyPackPieces } from "@/lib/combos";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Banknote, Bell, Check, ChevronDown, Heart, Link2, MessageCircle, PackageCheck, RotateCcw, Ruler, ShieldCheck, Star, Store, Truck } from "lucide-react";
import { perks } from "@/lib/perks";
import { BuyReassurance } from "./reassurance";
import { money } from "@/lib/format";
import { ProductGallery } from "./product-gallery";
import { track } from "./tracker";
import { fitTip, SizeGuideButton, SizeTables, type SizeTable } from "./size-guide";
import NextImage from "next/image";
import { useCart } from "./cart-context";
import { QtyStepper } from "./cart-drawer";
import { Countdown } from "./countdown";
import { DeliveryCheck } from "./delivery-check";
import { PackBuilder, type Pack } from "./pack-builder";
import { swatchFor } from "@/lib/combos";

type Variant = {
  id: string; option1: string; option2: string; colorHex: string | null; sku: string | null;
  stock: number; price: number; mrp: number; saleName: string | null; saleEndsAt: number | null;
};
type Product = {
  id: string; name: string; slug: string; shortDescription: string | null; description: string | null; material: string | null; care: string | null; sizeGuide: string | null; sizeChart?: SizeTable[]; sizeHeights: Record<string, string>;
  option1Label: string; option2Label: string; deliveryMode: "free" | "flat"; deliveryCharge: number; codAllowed: boolean; returnable: boolean;
  showStockCount: boolean; lowStockThreshold: number; maxPerOrder: number | null; maxPerCustomer: number | null; forceOutOfStock: boolean; comingSoon: boolean; launchNote: string | null;
  minPieces?: number; comboAbove?: number | null;
  /** Make-your-own packs: the buyer picks a pack size, a size, then a colour for each piece. */
  packs?: Pack[];
};
type Props = {
  brand?: { name: string; slug: string; isHouse: boolean; logo?: string | null } | null;
  /** forOption: the colour or piece a photo shows; null = every variant. */
  product: Product; images: { url: string; alt: string | null; forOption?: string | null }[]; variants: Variant[];
  rating: { avg: number; count: number }; wished: boolean;
  /** From the link (?size=…&pick=…), e.g. Google Shopping or a reorder: start with this size and piece chosen. */
  initial?: { size?: string; pick?: string };
  settings: { codEnabled: boolean; codFee: number; codMaxOrder: number; onlinePayments: boolean; dispatchDays: number; deliveryDaysMin: number; deliveryDaysMax: number; returnWindowDays: number; deliveryArea: string; areaRestricted: boolean;
    /** Who sells and ships: shown quietly under the buy buttons, as marketplaces do. */
    seller?: { name: string; place: string | null; phone: string | null; tel: string | null } };
  /** Cart offers, cheapest threshold first: "₹1,000+ → 10% off". */
  tiers?: { minSubtotal: number; minPieces: number; label: string; reward: string }[];
  /** Sold at a combo price (packs): cart offers and coupons don't apply on top. */
  combo?: boolean;
  /** The same product's other listings (colours, ages, packs), to hop between. */
  siblings?: import("@/lib/siblings").Siblings | null;
  /** A running campaign (lib/promo.ts): shown as a sale box under the price. */
  promo?: { name: string; endsAt: number; ends: string } | null;
};

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line py-1">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-[13px] font-bold tracking-[0.08em] uppercase">{title}<ChevronDown size={18} className="transition-transform group-open:rotate-180" aria-hidden /></summary>
      <div className="mt-2 text-sm leading-relaxed whitespace-pre-line text-ink-soft">{children}</div>
    </details>
  );
}

function soldLabel(p: Product, v: Variant | null) {
  const parts = v ? [v.option1 !== "Free size" ? `${p.option1Label} ${v.option1}` : "", v.option2 !== "Default" ? v.option2 : ""].filter(Boolean) : [];
  return parts.length ? `${parts.join(" in ")} is sold out` : "Sold out";
}

function NotifyForm({ product, variant, soon = false, inStock = [], otherColors = [], onColor, onSize, picked }: { product: Product; variant: Variant | null; soon?: boolean; inStock?: string[]; otherColors?: string[]; onColor?: (c: string) => void; onSize?: (s: string) => void; /** What the shopper chose ("Set, size S"), when that differs from the piece that ran out. */ picked?: string }) {
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  return (
    <div className={soon ? "bg-slate-soft p-4" : "bg-sand-soft p-4"}>
      {soon ? (
        <p className="flex flex-wrap items-center gap-2 font-bold uppercase"><Bell size={18} aria-hidden /> Coming soon{product.launchNote && <span className="text-sm font-semibold normal-case text-ink-soft">· {product.launchNote}</span>}</p>
      ) : <p className="flex items-center gap-2 font-semibold"><Bell size={18} aria-hidden /> {picked ? `${picked} is sold out` : soldLabel(product, variant)}</p>}
      {!soon && otherColors.length > 0 && variant && (
        <p className="mt-1 text-sm">This size is in stock in {otherColors.map((c, i) => <span key={c}>{i ? ", " : ""}<button type="button" className="font-semibold underline" onClick={() => onColor?.(c)}>{parseChoice(c).colour ?? c}</button></span>)}.</p>
      )}
      {!soon && inStock.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm" data-testid="in-stock-sizes"><span className="text-ink-soft">In stock:</span>
          {inStock.map((s) => <button key={s} type="button" onClick={() => onSize?.(s)} className="min-h-9 border border-ink bg-white px-2.5 py-1 text-xs font-semibold hover:bg-ink hover:text-white">{s}</button>)}
        </div>
      )}
      {state === "done" ? (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-pine" role="status"><Check size={16} aria-hidden /> You&apos;re on the list. {soon ? "We'll message you the day it launches." : "We'll message you as soon as it's back."}</p>
      ) : (
        <form className="mt-2 space-y-2" onSubmit={async (e) => {
          e.preventDefault();
          setState("busy"); setError("");
          const res = await fetch("/api/stock-alert", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: product.id, variantId: variant?.id, contact }) });
          const json = await res.json();
          if (!res.ok) { setError(json.error ?? "Please try again."); setState("idle"); } else setState("done");
        }}>
          <label htmlFor="notify" className="block text-sm">{soon ? "Not on sale yet. Get a message the day it launches:" : `Get a message the moment ${variant && variant.option1 !== "Free size" ? `size ${variant.option1}` : "it"} is back:`}</label>
          <div className="flex gap-2">
            <input id="notify" required value={contact} onChange={(e) => setContact(e.target.value)} className="input min-w-0" placeholder="WhatsApp or email" />
            <button disabled={state === "busy"} className="btn btn-ink shrink-0">Notify me</button>
          </div>
          {error && <p className="text-sm font-medium text-clay" role="alert">{error}</p>}
        </form>
      )}
    </div>
  );
}

/** A listing sold as separate Top and Bottom pieces also offers both together. A set has no stock of its own: it takes one of each piece. */
export const SET = "Set (Top + Bottom)";
/** Piece names that are a lower half; any name ending in "top" is an upper half ("Top", "V-neck top"). */
import { isSetName, parseChoice, pieceChoices } from "@/lib/sets";

export function ProductDetail({ brand, product: p, images, variants, rating, wished, settings, tiers = [], initial, promo, combo = false, siblings = null }: Props) {
  const router = useRouter();
  const { add } = useCart();
  const sizes = useMemo(() => [...new Set(variants.map((v) => v.option1))], [variants]);
  // A listing sold as tops and a bottom also offers each top with the bottom as a set: "Set (Top + Bottom)".
  // Pieces are picked in two steps: the piece (Set / Top / Bottom), then the colours that piece comes in.
  const { colors, sets, pieces } = useMemo(() => {
    const m = new Map<string, string | null>();
    variants.forEach((v) => { if (v.option2 !== "Default") m.set(v.option2, v.colorHex); });
    const pieces = pieceChoices([...m.keys()]);
    const sets = new Map<string, [string, string]>();
    if (!pieces) return { colors: [...m].map(([name, hex]) => ({ name, hex })), sets, pieces };
    for (const c of pieces) if (c.set) sets.set(c.name, c.set);
    return { colors: pieces.map((c) => ({ name: c.name, hex: m.get(c.name) ?? (c.set ? m.get(c.set[0]) ?? null : null) })), sets, pieces };
  }, [variants]);
  const choiceOf = (name: string) => pieces?.find((c) => c.name === name);
  const pieceBases = pieces ? [...new Set(pieces.map((c) => c.base))] : [];
  const isSet = (c: string) => sets.has(c);
  const hasSet = sets.size > 0;
  // Text choices (Top / Bottom / Set) are shown as buttons, real colours as swatches.
  const asText = colors.length > 0 && colors.every((c) => !c.hex);
  /** The variant for a size and choice; for a set, a combined view of its top and bottom. */
  const pick = (s: string, c: string): Variant | null => {
    const parts = sets.get(c);
    if (!parts) return variants.find((v) => v.option1 === s && v.option2 === c) ?? null;
    const t = variants.find((v) => v.option1 === s && v.option2 === parts[0]), b = variants.find((v) => v.option1 === s && v.option2 === parts[1]);
    if (!t || !b) return null;
    return { ...t, id: `${t.id}+${b.id}`, option2: c, stock: Math.min(t.stock, b.stock), price: t.price + b.price, mrp: t.mrp + b.mrp, saleEndsAt: t.saleEndsAt ?? b.saleEndsAt, saleName: t.saleName ?? b.saleName };
  };
  const first = variants.find((v) => v.stock > 0) ?? variants[0];
  const startPick = initial?.pick && colors.some((c) => c.name === initial.pick) ? initial.pick : null;
  // Thermals open on the Set (the card and the page title quote the set), else the first in stock.
  // A set the owner listed as its own option ("Set (Round Neck Top + Bottom)") counts too.
  const firstSet = colors.find((c) => (isSet(c.name) || isSetName(c.name)) && variants.some((v) => (v.option2 === c.name || sets.get(c.name)?.includes(v.option2)) && v.stock > 0));
  const startColour = startPick ?? firstSet?.name ?? (hasSet ? colors[0].name : first?.option2 ?? "Default");
  const [color, setColor] = useState(startColour);
  /** Listings sold in twos start at two single pieces; a set is already two. */
  const qtyFor = (c: string) => (isSet(c) ? 1 : Math.max(1, p.minPieces ?? 1));
  // Clothing: the buyer must choose a size themselves; guessing one leads to wrong-size orders and returns.
  const needsSize = sizes.length > 1;
  const [size, setSize] = useState(initial?.size && sizes.includes(initial.size) ? initial.size : needsSize ? "" : first?.option1 ?? "Free size");
  const [sizeError, setSizeError] = useState(false);
  const [qty, setQty] = useState(() => qtyFor(startColour));
  const [imgIdx, setImgIdx] = useState(0);
  const [heart, setHeart] = useState(wished);
  const [copied, setCopied] = useState(false);

  const variant = pick(size, color);
  const soon = p.comingSoon;
  const nothingLeft = !variants.some((v) => v.stock > 0);
  // Make-your-own packs get their own picker (pack, size, a colour per piece) while there's stock to pick from.
  const packMode = Boolean(p.packs?.length) && !soon && !nothingLeft;
  const [packPrice, setPackPrice] = useState<{ price: number; mrp: number; label: string } | null>(null);
  const choosing = needsSize && !size && !nothingLeft;
  const sold = soon || nothingLeft || (!choosing && (!variant || variant.stock === 0));
  // Prepaid-only item while online payment isn't live yet: say so instead of letting checkout fail.
  const cannotPay = !settings.onlinePayments && !(p.codAllowed && settings.codEnabled);
  const perk = perks(settings);
  const codHere = perk.cod && p.codAllowed;
  const cap = variant ? Math.min(variant.stock, p.maxPerOrder ?? Infinity, p.maxPerCustomer ?? Infinity) : 0;
  // Before a size is picked, show the chosen piece (or set) in its first size that's in stock.
  const shown = variant ?? pick(sizes.find((sz) => (pick(sz, color)?.stock ?? 0) > 0) ?? sizes[0], color) ?? first;
  const price = packMode && packPrice ? packPrice.price : shown?.price ?? 0;
  const mrp = packMode && packPrice ? packPrice.mrp : shown?.mrp ?? 0;
  const pct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const saleEnds = variant?.saleEndsAt ?? first?.saleEndsAt;
  const low = variant && variant.stock > 0 && variant.stock <= p.lowStockThreshold;

  // Photos tied to a colour or piece (set in admin): the chosen one's photos first (a set shows both its
  // pieces), then the photos for every variant. Photos of the other choices are left out.
  const tagged = images.some((im) => im.forOption);
  const gallery = useMemo(() => {
    if (!tagged) return images;
    const mine = sets.get(color) ?? [color];
    const list = [...images.filter((im) => im.forOption && mine.includes(im.forOption)), ...images.filter((im) => !im.forOption)];
    return list.length ? list : images;
  }, [images, tagged, sets, color]);
  const pickColor = (name: string) => {
    setColor(name); setQty(qtyFor(name));
    if (tagged) { setImgIdx(0); return; }
    const i = images.findIndex((im) => im.alt?.toLowerCase().includes(`in ${name.toLowerCase()}`));
    if (i >= 0) setImgIdx(i);
  };
  const shareUrl = () => `${window.location.origin}/p/${p.slug}`;
  const askSize = () => {
    setSizeError(true);
    document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const addVariant = (open: boolean) => { if (variant) { for (const id of variant.id.split("+")) add(id, Math.min(qty, Math.max(cap, 1)), { open }); track("add_to_cart", `${p.name} · ${variant.option2} · ${variant.option1}`, p.id); } };
  const buyNow = () => { if (choosing) return askSize(); if (variant) { addVariant(false); router.push("/checkout"); } };
  const addCart = () => { if (choosing) return askSize(); if (variant) { addVariant(true); setQty(qtyFor(color)); } };
  /** For "notify me" on a sold-out set: the piece that ran out. */
  const alertVariant = variant && isSet(color) ? variants.find((v) => variant.id.split("+").includes(v.id) && v.stock === 0) ?? null : variant;
  const toggleWish = async () => {
    const next = !heart;
    setHeart(next);
    const res = await fetch("/api/wishlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: p.id, on: next }) });
    if (res.status === 401) window.location.href = `/login?next=${encodeURIComponent(`/p/${p.slug}?wish=${p.id}`)}`;
  };

  return (
    <div className="grid gap-6 pb-24 md:grid-cols-2 md:gap-10 md:pb-0" data-product-id={p.id}>
      <div className="-mx-4 min-w-0 sm:mx-0 md:sticky md:top-32 md:self-start">
        <ProductGallery key={tagged ? color : "all"} images={gallery} name={p.name} index={Math.min(imgIdx, gallery.length - 1)} onIndex={setImgIdx}
          badge={soon ? <span className="sticker absolute top-3 left-3 bg-slate text-white">Coming soon</span> : pct > 0 && <span className="sticker absolute top-3 left-3 bg-madder text-white">{pct}% off</span>} />
      </div>

      <div>
        {brand && (
          <Link href={`/brands/${brand.slug}`} className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.12em] uppercase hover:text-madder" data-testid="brand-link">
            {brand.logo && <span className="relative h-10 w-24 shrink-0 overflow-hidden rounded-sm border border-line bg-white"><NextImage src={brand.logo} alt="" fill sizes="96px" className="object-contain p-0.5" /></span>}
            <span>{brand.name}</span>{brand.isHouse && <span className="bg-ink px-1.5 py-0.5 text-[11px] text-white">Our label</span>}
          </Link>
        )}
        <h1 className="text-[2.4rem] sm:text-5xl">{p.name}</h1>
        {rating.count > 0 && <a href="#reviews" className="mt-1 inline-flex items-center gap-1 text-sm font-medium"><Star size={15} className="fill-ink text-ink" aria-hidden />{rating.avg.toFixed(1)} <span className="font-normal underline">({rating.count} reviews)</span></a>}
        {p.shortDescription && <p className="mt-2 text-ink-soft">{p.shortDescription}</p>}

        <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
          <span className="text-[1.75rem] font-bold" data-testid="price">{money(price)}</span>
          {mrp > price && <><span className="text-ink-soft">MRP <s>{money(mrp)}</s></span><span className="font-bold text-madder">{pct}% off</span></>}
        </div>
        {packMode && packPrice && <p className="-mt-0.5 text-sm font-semibold" data-testid="price-for">for {packPrice.label.replace(/^Pack of /, "")}{packPrice.label.startsWith("Pack") ? " pieces" : ""}</p>}
        <p className="text-xs text-ink-soft">Inclusive of all taxes{(() => {
          // A ready-made pack ("Pack of 4", "Pack of 2: White + Black"): what each piece works out to, to compare packs.
          const n = !packMode ? readyPackPieces(shown?.option2 ?? "") : null;
          return n && n > 1 ? <> · <b className="font-semibold text-ink" data-testid="per-piece">{money(Math.round(price / n / 100) * 100)} per piece</b></> : null;
        })()}</p>
        {promo && !p.comingSoon && (() => {
          const best = tiers.filter((t) => t.minPieces > 0).sort((x, y) => y.minPieces - x.minPieces)[0];
          const first = tiers.filter((t) => t.minPieces > 0).sort((x, y) => x.minPieces - y.minPieces)[0];
          return (
            <a href="/sale" className="mt-3 block border-2 border-[#E3202A] bg-gradient-to-r from-[#FFF3B0] to-[#FFC83A] p-3 text-[#4A1420]" data-testid="promo-box">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-display text-xl uppercase leading-none"><span className="wv-flash size-2.5 rounded-full bg-[#E3202A]" aria-hidden />{promo.name} is on</span>
                <span className="bg-[#E3202A] px-2 py-1 text-xs font-bold text-white uppercase">Ends in <Countdown endsAt={promo.endsAt} compact /></span>
              </span>
              {best && first && <span className="mt-1.5 block text-sm font-semibold">Pick any {first.minPieces}+ pieces for {first.reward.replace(/ off.*$/, "")} extra off, up to {best.reward.replace(/ off.*$/, "")} with {best.minPieces}. Mix sizes for the whole family. Applied in your cart.</span>}
            </a>
          );
        })()}
        {brand && !brand.isHouse && (
          <p className="mt-2 inline-flex items-center gap-1.5 bg-pine-soft px-2.5 py-1 text-xs font-bold text-pine"><ShieldCheck size={14} aria-hidden /> 100% original {brand.name} product, bought direct from {brand.name}</p>
        )}
        {!soon && (perk.fastShipping || codHere) && (
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold" data-testid="perk-line">
            {perk.fastShipping && <span className="inline-flex items-center gap-1.5"><PackageCheck size={15} aria-hidden className="text-pine" />{perk.shipping}</span>}
            {codHere && <span className="inline-flex items-center gap-1.5"><Banknote size={15} aria-hidden className="text-pine" />Cash on delivery available</span>}
          </p>
        )}

        {(p.minPieces ?? 1) > 1 && !packMode && (
          <div className="mt-3 border border-dashed border-ink/40 bg-sand-soft p-3 text-sm" data-testid="combo">
            <p><b>Sold in {p.minPieces}s.</b> Mix any sizes, tops and trousers{isSet(color) ? ", or take a set" : ""}.</p>
            {(() => {
              const first = tiers.filter((t) => t.minPieces > 0).sort((x, y) => x.minPieces - y.minPieces)[0];
              return first
                ? <p className="mt-1 text-xs text-ink-soft">Going for {first.reward}? A single piece is fine in a cart of {first.minPieces} or more pieces.</p>
                : p.comboAbove != null && <p className="mt-1 text-xs text-ink-soft">Cart over {money(p.comboAbove)}? Single pieces are fine too.</p>;
            })()}
          </div>
        )}

        {saleEnds && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-madder px-3 py-2.5 text-sm font-semibold text-white">
            <span className="uppercase">{variant?.saleName ?? first?.saleName} ends in</span><Countdown endsAt={saleEnds} compact />
          </div>
        )}

        {siblings && siblings.items.length > 0 && (
          <nav aria-label={`Other ${siblings.title.toLowerCase()}s`} className="mt-5" data-testid="siblings">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-xs font-bold tracking-[0.08em] uppercase">{siblings.title}: <span className="font-semibold normal-case tracking-normal text-ink-soft">{siblings.items.find((i) => i.current)?.label}</span></p>
              {/* Ages are separate listings, so the size row is hidden there: its size guide moves here. */}
              {siblings.title === "Age" && sizes.length === 1 && <span className="text-xs"><SizeGuideButton tables={p.sizeChart ?? []} note={p.sizeGuide} tip={fitTip(p.name, sizes)} charts={images.filter((im) => /size chart|size guide/i.test(im.alt ?? ""))} selected={sizes[0]} name={p.name} /></span>}
            </div>
            <div className="flex flex-wrap gap-2">
              {siblings.items.map((s) => (
                <Link key={s.href} href={s.href} aria-current={s.current ? "page" : undefined} scroll={false}
                  className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm ${s.current ? "border-ink bg-ink text-white" : "border-line hover:border-ink"} ${s.inStock ? "" : "text-ink-soft line-through decoration-1"}`}>
                  {s.hex && <span className="size-4 shrink-0 rounded-full border border-black/15" style={{ background: s.hex }} aria-hidden />}
                  {s.label}{!s.inStock && <span className="sr-only"> (sold out)</span>}
                </Link>
              ))}
            </div>
          </nav>
        )}
        {siblings?.others && (
          <p className="mt-3 flex flex-wrap items-center gap-x-1 text-sm" data-testid="sibling-others">
            <span className="font-semibold">{siblings.others.title}</span>
            {siblings.others.items.map((s) => <Link key={s.href} href={s.href} className="inline-flex min-h-10 items-center px-1 underline underline-offset-2 hover:text-madder">{s.label}</Link>)}
          </p>
        )}
        {packMode ? (
          <PackBuilder productId={p.id} name={p.name} packs={p.packs!} singles={(p.minPieces ?? 1) <= 1} variants={variants} sizeLabel={p.option1Label} onColour={(c) => { if (tagged) { setColor(c); setImgIdx(0); } }}
            sizeHeights={p.sizeHeights} maxPerOrder={p.maxPerOrder} maxPerCustomer={p.maxPerCustomer} initialSize={initial?.size} cannotPay={cannotPay} onPrice={setPackPrice}
            reassurance={<BuyReassurance settings={{ ...settings, codEnabled: codHere, returnWindowDays: p.returnable ? settings.returnWindowDays : 0 }} online={settings.onlinePayments} className="mt-3 md:text-left" />}
            sizeGuide={<SizeGuideButton tables={p.sizeChart ?? []} note={p.sizeGuide} tip={fitTip(p.name, sizes)} charts={images.filter((im) => /size chart|size guide/i.test(im.alt ?? ""))} name={p.name} />} />
        ) : <>
        {pieces ? (() => {
          const now = choiceOf(color);
          const inStockAny = (name: string) => sizes.some((s) => (pick(s, name)?.stock ?? 0) > 0);
          const ofBase = (base: string) => pieces.filter((c) => c.base === base);
          /** Switching piece keeps the colour when that piece has it, else its first colour in stock. */
          const choosePiece = (base: string) => {
            const opts = ofBase(base);
            const keep = opts.find((c) => c.colour === now?.colour) ?? opts.find((c) => inStockAny(c.name)) ?? opts[0];
            if (keep) pickColor(keep.name);
          };
          const shades = now ? ofBase(now.base).filter((c) => c.colour) : [];
          const hexOf = (name: string) => colors.find((x) => x.name === name)?.hex ?? null;
          return (
            <>
              <fieldset className="mt-5" data-testid="piece-picker">
                <legend className="mb-2 text-xs font-bold tracking-[0.08em] uppercase">{/piece/i.test(p.option2Label) ? "Piece" : p.option2Label}: <span className="font-semibold normal-case tracking-normal text-ink-soft">{now?.base}</span></legend>
                <div className="flex flex-wrap gap-2.5">
                  {pieceBases.map((base) => {
                    const any = ofBase(base).some((c) => inStockAny(c.name));
                    return (
                      <button key={base} type="button" aria-pressed={base === now?.base} onClick={() => choosePiece(base)}
                        className={`min-h-11 border px-3.5 py-2 text-sm font-semibold ${base === now?.base ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"} ${any ? "" : "text-ink/40 line-through"}`}>{base}</button>
                    );
                  })}
                </div>
              </fieldset>
              {shades.length > 0 && (
                <fieldset className="mt-5" data-testid="colour-picker">
                  <legend className="mb-2 text-xs font-bold tracking-[0.08em] uppercase">Colour: <span className="font-semibold normal-case tracking-normal text-ink-soft">{now?.colour}</span></legend>
                  <div className="flex flex-wrap gap-2.5">
                    {shades.map((c) => {
                      const any = inStockAny(c.name), hex = hexOf(c.name);
                      return (
                        <button key={c.name} type="button" aria-pressed={c.name === color} aria-label={`${c.colour}${any ? "" : ", sold out"}`} onClick={() => pickColor(c.name)}
                          className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm font-semibold ${c.name === color ? "border-ink ring-1 ring-ink" : "border-[#cfcfcf] hover:border-ink"} ${any ? "" : "text-ink/40 line-through"}`}>
                          {hex && <span aria-hidden className="size-5 shrink-0 rounded-full border border-black/15" style={{ background: hex }} />}{c.colour}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </>
          );
        })() : colors.length === 1 && colors[0].name !== "Default" && !siblings?.items.length && !/^pack of \d+/i.test(colors[0].name) ? (
          // One option only: say what it is, no button to press.
          <p className="mt-5 text-xs font-bold tracking-[0.08em] uppercase">{p.option2Label}: <span className="font-semibold normal-case tracking-normal text-ink-soft">{colors[0].name}</span></p>
        ) : (colors.length > 1 || (colors.length === 1 && /^pack of \d+\s*:/i.test(colors[0].name))) && (
          <fieldset className="mt-5">
            <legend className="mb-2 text-xs font-bold tracking-[0.08em] uppercase">{p.option2Label}: <span className="font-semibold normal-case tracking-normal text-ink-soft">{color}</span></legend>
            <div className="flex flex-wrap gap-2.5">
              {colors.map((c) => {
                const any = sizes.some((s) => (pick(s, c.name)?.stock ?? 0) > 0);
                if (asText) return (
                  <button key={c.name} type="button" aria-pressed={c.name === color} onClick={() => pickColor(c.name)}
                    className={`min-h-11 border px-3.5 py-2 text-sm font-semibold ${c.name === color ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"} ${any ? "" : "text-ink/40 line-through"}`}><span className="inline-flex items-center gap-2">{(c.hex ?? (sets.get(c.name) ? colors.find((x) => x.name === sets.get(c.name)![0])?.hex : null)) && <span aria-hidden className="size-3 shrink-0 rounded-full border border-current/30" style={{ background: c.hex ?? colors.find((x) => x.name === sets.get(c.name)![0])?.hex ?? undefined }} />}{c.name}</span></button>
                );
                return (
                  <button key={c.name} type="button" aria-pressed={c.name === color} aria-label={`${c.name}${any ? "" : ", sold out"}`} title={c.name} onClick={() => pickColor(c.name)}
                    className={`relative size-9 rounded-full border ${c.name === color ? "border-ink ring-1 ring-ink ring-offset-2" : "border-ink/15"} ${any ? "" : "opacity-40"}`} style={{ background: swatchFor(c.name, c.hex) ?? "#ddd" }} />
                );
              })}
            </div>
          </fieldset>
        )}
        {/* One size fits all: say so, so nobody wonders where the sizes are. */}
        {sizes.length === 1 && sizes[0] === "Free size" && (
          <div className="mt-5 flex items-center justify-between gap-3"><p data-testid="free-size" className="text-xs font-bold tracking-[0.08em] uppercase">{p.option1Label}: <span className="font-semibold normal-case tracking-normal text-ink-soft">Free size</span></p>
            <SizeGuideButton tables={p.sizeChart ?? []} note={p.sizeGuide} tip={fitTip(p.name, sizes)} charts={images.filter((im) => /size chart|size guide/i.test(im.alt ?? ""))} name={p.name} /></div>
        )}
        {(sizes.length > 1 || sizes[0] !== "Free size") && !(siblings?.title === "Age" && sizes.length === 1) && (
          <fieldset id="size-picker" className={`mt-5 ${sizeError && choosing ? "rounded-sm p-2 ring-1 ring-clay" : ""}`}>
            <legend className="mb-2 flex w-full items-center justify-between gap-3 text-xs font-bold tracking-[0.08em] uppercase">
              <span>{choosing ? `Select ${p.option1Label.toLowerCase()}` : p.option1Label}</span>
              <span className="tracking-normal normal-case"><SizeGuideButton tables={p.sizeChart ?? []} note={p.sizeGuide} tip={fitTip(p.name, sizes)} charts={images.filter((im) => /size chart|size guide/i.test(im.alt ?? ""))} selected={size || undefined} name={p.name} /></span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => {
                const v = pick(s, color);
                const out = !v || v.stock === 0;
                const h = p.sizeHeights[s];
                return (
                  <button key={s} type="button" aria-pressed={s === size} aria-label={h ? `${s}, ${h} cm${out ? ", sold out" : ""}` : undefined} onClick={() => { setSize(s); setQty(qtyFor(color)); setSizeError(false); }}
                    className={`min-h-11 min-w-12 border px-3.5 text-sm font-semibold ${h ? "py-1.5 leading-tight" : "py-2.5"} ${s === size ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"} ${out ? "text-ink/40 line-through" : ""}`}>
                    {s}{h && <span className={`block text-[11px] font-medium ${s === size ? "text-white/80" : "text-ink-soft"}`}>{h} cm</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        <div className="mt-5" aria-live="polite">
          {sold ? (
            <NotifyForm key={variant?.id ?? "all"} product={p} variant={soon ? null : alertVariant} soon={soon} inStock={nothingLeft || soon ? [] : sizes.filter((s) => (pick(s, color)?.stock ?? 0) > 0)} onSize={(s) => { setSize(s); setSizeError(false); }}
              picked={isSet(color) && !soon ? [color, size && size !== "Free size" ? `${p.option1Label} ${size}` : ""].filter(Boolean).join(", ") : undefined}
              otherColors={nothingLeft || soon || !variant ? [] : colors.map((c) => c.name).filter((c) => c !== color && (!pieces || choiceOf(c)?.base === choiceOf(color)?.base) && (pick(variant.option1, c)?.stock ?? 0) > 0)} onColor={pickColor} />
          ) : (
            <>
              {choosing && <p className={`mb-3 text-sm font-medium ${sizeError ? "text-clay" : "text-ink-soft"}`} role={sizeError ? "alert" : undefined}>{sizeError ? `Please select a ${p.option1Label.toLowerCase()} first.` : `Select a ${p.option1Label.toLowerCase()} to see availability.`}</p>}
              {!choosing && p.showStockCount && (
                <p className={`mb-3 flex items-center gap-2 text-sm ${low ? "text-clay" : "text-pine"}`}>
                  <span className={`size-1.5 rounded-full ${low ? "bg-clay" : "bg-pine"}`} aria-hidden />
                  {(() => {
                    // Count what's sold: packs, combos and sets by the pack ("Only 2 packs left"), else just the number.
                    const n = variant!.stock, combo = /^pack of \d+\s*:/i.test(variant!.option2), pack = !combo && (readyPackPieces(variant!.option2) ?? 0) > 1;
                    const noun = isSet(color) ? ["set", "sets"] : combo ? ["combo", "combos"] : pack ? ["pack", "packs"] : ["piece", "pieces"];
                    const what = ` ${n === 1 ? noun[0] : noun[1]}`;
                    return low ? `Only ${n}${what} left` : `${n}${what} available`;
                  })()}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                {!choosing && <QtyStepper qty={qty} max={cap} label={p.name} onChange={setQty} />}
                {(p.maxPerOrder || p.maxPerCustomer) && <span className="text-xs font-medium text-ink-soft">Limit {[p.maxPerOrder && `${p.maxPerOrder} per order`, p.maxPerCustomer && `${p.maxPerCustomer} per customer`].filter(Boolean).join(", ")}</span>}
              </div>
              {cannotPay
                ? <p className="mt-4 rounded-sm border border-line bg-sand-soft p-3 text-sm font-medium">This item is prepaid only, and online payment opens soon. Please check back shortly.</p>
                : <>
                    <div className="mt-4 hidden gap-3 md:flex">
                      <button onClick={addCart} className="btn btn-white flex-1">Add to cart</button>
                      <button onClick={buyNow} className="btn btn-primary flex-1">Buy now</button>
                    </div>
                    <BuyReassurance settings={{ ...settings, codEnabled: codHere, returnWindowDays: p.returnable ? settings.returnWindowDays : 0 }} online={settings.onlinePayments} className="mt-3 md:text-left" />
                  </>}
            </>
          )}
        </div>
        </>}

        {combo && !soon && <p className="mt-4 text-xs text-ink-soft" data-testid="combo-note">Already at a combo price, so cart offers and coupons don&apos;t apply on top.</p>}
        {tiers.length > 0 && !soon && !combo && (
          <div className="mt-5 bg-sand-soft p-3" data-testid="tiers">
            <p className="text-[13px] font-bold tracking-[0.08em] uppercase">Buy more, save more</p>
            {/* An even split (2 × 2 on phones, one row wider up), so no tier sits alone on its own row. */}
            <ul className={`mt-2 grid gap-2 ${tiers.length % 2 === 0 ? "grid-cols-2 sm:grid-cols-4" : tiers.length === 1 ? "grid-cols-1" : "grid-cols-3"}`}>
              {tiers.map((t) => (
                <li key={`${t.minPieces}-${t.minSubtotal}`} className="border border-dashed border-ink/40 bg-white px-2.5 py-2 text-center">
                  <span className="block text-xs font-semibold">{t.label}</span>
                  <b className="block text-base leading-tight text-madder">Extra {t.reward}</b>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-ink-soft">Extra, on top of the prices you see. {tiers.some((t) => t.minPieces) ? "Mix any styles, sizes and brands. " : "Mix any items. "}Applied automatically in your cart.</p>
          </div>
        )}

        {!soon && <DeliveryCheck area={settings.deliveryArea} restricted={settings.areaRestricted} days={`Delivered in about ${settings.deliveryDaysMin}–${settings.deliveryDaysMax} days. Enter your pincode for the exact date.`} />}

        <ul className="mt-5 grid gap-2 text-sm">
          <li className="flex items-center gap-2"><Truck size={17} strokeWidth={1.5} aria-hidden className="shrink-0" />{p.deliveryMode === "free" || p.deliveryCharge === 0 ? <span className="text-pine">Free delivery</span> : <span>Delivery charge: {money(p.deliveryCharge)}</span>}</li>
          <li className="flex items-center gap-2"><ShieldCheck size={17} strokeWidth={1.5} aria-hidden className="shrink-0" />{perk.fastShipping ? `${perk.shipping}, delivered in about` : "Delivered in about"} {settings.deliveryDaysMin}–{settings.deliveryDaysMax} days</li>
          {codHere && <li className="flex items-center gap-2"><Banknote size={17} strokeWidth={1.5} aria-hidden className="shrink-0" />{perk.codLine}{settings.codMaxOrder > 0 ? ` on orders up to ${money(settings.codMaxOrder).replace(/\.00$/, "")}` : ""}</li>}
          <li className="flex items-center gap-2"><RotateCcw size={17} strokeWidth={1.5} aria-hidden className="shrink-0" />{p.returnable ? `Returnable within ${settings.returnWindowDays} days of delivery, free pickup` : "This item can't be returned"}</li>
        </ul>
        {settings.seller && (
          <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-[13px] text-ink-soft" data-testid="seller">
            <Store size={16} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" />
            <span>Sold and shipped by <b className="text-ink">{settings.seller.name}</b>{settings.seller.place ? `, ${settings.seller.place}` : ""}.{settings.seller.phone && <> Questions before you buy? Call or WhatsApp <a className="font-semibold text-ink underline underline-offset-2" href={`tel:${settings.seller.tel}`}>{settings.seller.phone}</a>.</>}</span>
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <a className="btn btn-white btn-sm" target="_blank" rel="noreferrer"
            href={`https://wa.me/?text=${encodeURIComponent(`${p.name} from WonderVastra`)}%20${encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/p/${p.slug}?utm_source=whatsapp&utm_campaign=share`)}`}>
            <MessageCircle size={15} aria-hidden /> Share
          </a>
          <button className="btn btn-white btn-sm" onClick={async () => { await navigator.clipboard?.writeText(shareUrl()).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
            {copied ? <Check size={15} aria-hidden /> : <Link2 size={15} aria-hidden />} {copied ? "Copied" : "Copy link"}
          </button>
          <button className="btn btn-white btn-sm" onClick={toggleWish} aria-pressed={heart}>
            <Heart size={15} className={heart ? "fill-madder text-madder" : ""} aria-hidden /> {heart ? "Wishlisted" : "Wishlist"}
          </button>
        </div>

        <div className="mt-5 border-t border-line">
          {p.description && <Accordion title="Description" open>{p.description}</Accordion>}
          {p.material && <Accordion title="Material">{p.material}</Accordion>}
          {(p.sizeChart?.length || p.sizeGuide || sizes.some((s) => p.sizeHeights[s])) && (
            <Accordion title="Size guide" open={!p.description}>
              {p.sizeChart?.length ? <div className="whitespace-normal text-ink"><SizeTables tables={p.sizeChart} highlight={size || undefined} /></div> : null}
              {sizes.some((s) => p.sizeHeights[s]) && (
                <table className="mb-2 w-full max-w-xs text-left text-sm whitespace-normal [&_td]:border-b [&_td]:border-line [&_td]:py-1 [&_th]:pb-1 [&_th]:text-xs [&_th]:font-bold [&_th]:uppercase">
                  <thead><tr><th>{p.option1Label}</th><th>Child&apos;s height</th></tr></thead>
                  <tbody>{sizes.map((s) => <tr key={s}><td className="font-medium text-ink">{s}</td><td>{p.sizeHeights[s] ? `${p.sizeHeights[s]} cm` : "—"}</td></tr>)}</tbody>
                </table>
              )}
              {sizes.some((s) => p.sizeHeights[s]) && <span className="mb-2 block text-xs">Between sizes? Pick by height, and size up for room to grow.</span>}
              {p.sizeGuide && <span className="flex items-start gap-2"><Ruler size={16} aria-hidden className="mt-0.5 shrink-0" /><span>{p.sizeGuide}</span></span>}
            </Accordion>
          )}
          {p.care && <Accordion title="Care">{p.care}</Accordion>}
        </div>
      </div>

      {!sold && !cannotPay && !packMode && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-line bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="min-w-14"><p className="text-lg leading-none font-bold">{money(price)}</p>{mrp > price && <s className="text-xs text-ink-soft">{money(mrp)}</s>}</div>
          <button onClick={addCart} className="btn btn-white flex-1 px-2">Add to cart</button>
          <button onClick={buyNow} className="btn btn-primary flex-1 px-2">Buy now</button>
        </div>
      )}
      {/* Sold out (this size, or everything): the bar stays, pointing to the Notify me form. */}
      {sold && !soon && !packMode && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-line bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden">
          <p className="min-w-0 flex-1 text-sm font-semibold">{nothingLeft ? "Sold out" : "This one's sold out"}</p>
          <button onClick={() => { const el = document.getElementById("notify"); el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.focus({ preventScroll: true }); }} className="btn btn-ink px-4">Notify me</button>
        </div>
      )}
    </div>
  );
}
