"use client";
import { withBrand } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Banknote, Bell, Heart, PackageCheck, Plus, Star } from "lucide-react";
import type { ProductCard as Card } from "@/lib/catalog";
import { money } from "@/lib/format";
import { useCart } from "./cart-context";

export function ProductCard({ p, priority = false, wished = false }: { p: Card; priority?: boolean; wished?: boolean }) {
  const { add } = useCart();
  const [heart, setHeart] = useState(wished);
  const img = p.images[0];
  const hoverImg = p.images[1];

  async function toggleWish() {
    const next = !heart;
    setHeart(next);
    const res = await fetch("/api/wishlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: p.id, on: next }) });
    // Logged out: log in, and the heart tap is completed straight after (?wish=…).
    if (res.status === 401) { const u = new URL(window.location.href); u.searchParams.set("wish", p.id); window.location.href = `/login?next=${encodeURIComponent(u.pathname + u.search)}`; }
  }

  const soldOut = !p.inStock && !p.comingSoon;
  const badge = p.comingSoon ? { text: "Coming soon", cls: "bg-slate text-white" }
    : soldOut ? { text: "Sold out", cls: "bg-white text-ink" }
    : p.tags.includes("new") ? { text: "New", cls: "bg-ink text-white" }
    : p.tags.includes("bestseller") ? { text: "Bestseller", cls: "bg-white text-ink" } : null;

  return (
    <article className="group relative flex min-w-0 flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand-soft">
        <Link href={`/p/${p.slug}`} aria-label={withBrand(p.name, p.brandName)} className="absolute inset-0 block">
          {img && <Image src={img.url} alt={img.alt ?? p.name} fill priority={priority} sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className={`object-cover transition duration-500 group-hover:scale-[1.03] ${hoverImg ? "group-hover:opacity-0" : ""} ${p.inStock ? "" : "opacity-70"}`} />}
          {hoverImg && <Image src={hoverImg.url} alt="" fill sizes="25vw" className="hidden object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:block" />}
        </Link>
        {badge && <span className={`sticker pointer-events-none absolute top-2 left-2 ${badge.cls}`}>{badge.text}</span>}
        {p.inStock && p.discountPct > 0 && <span className="promo-only sticker pointer-events-none absolute bottom-2 left-2 bg-[#FFC83A] text-[#4A1420]">Sale</span>}
        <button type="button" onClick={toggleWish} aria-label={heart ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`} aria-pressed={heart} className="absolute top-1 right-1 grid size-11 place-items-center">
          <span className="grid size-8 place-items-center rounded-full bg-white/90"><Heart size={16} className={heart ? "fill-madder text-madder" : ""} aria-hidden /></span>
        </button>
        {p.comingSoon && p.launchNote && p.launchNote.trim().toLowerCase() !== "coming soon" && <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1.5 text-center text-[11px] font-bold tracking-[0.06em] text-white uppercase">{p.launchNote}</span>}
      </div>
      <div className="flex flex-1 flex-col pt-2.5">
        {/* Always one brand line (empty when there's no brand), so names and prices line up across a row. */}
        <p className="mb-0.5 min-h-[1rem] truncate text-[11px] font-extrabold tracking-[0.08em] uppercase">{p.brandName ? (p.brandSlug ? <Link href={`/brands/${p.brandSlug}`} className="relative -my-1.5 inline-block py-1.5 pr-2 hover:text-madder">{p.brandName}</Link> : p.brandName) : null}</p>
        <h3 className={`line-clamp-2 text-[13px] leading-snug sm:text-sm ${p.brandName ? "text-ink-soft" : "font-semibold"}`}><Link href={`/p/${p.slug}`} className="hover:underline">{p.name}</Link></h3>
        {p.ratingCount > 0 && <p className="mt-0.5 flex items-center gap-1 text-xs"><Star size={12} className="fill-ink" aria-hidden /><b>{p.rating.toFixed(1)}</b><span className="text-ink-soft">({p.ratingCount})</span></p>}
        <div className="mt-1 flex items-start justify-between gap-2">
          <p className="flex flex-wrap items-baseline gap-x-1.5 text-sm">
            <span className="font-bold">{money(p.price)}</span>
            {p.mrp > p.price && !p.comingSoon && <><s className="text-xs text-ink-soft">{money(p.mrp)}</s><span className="text-xs font-bold text-madder">{p.discountPct}% off</span></>}
          </p>
          {/* Quick add sits by the price (not on the photo, where it hid colour names printed on combo photos). */}
          {p.inStock && p.singleVariantId && (
            <button type="button" onClick={() => add(p.singleVariantId!, 1, { toast: p.name })} aria-label={`Add ${p.name} to cart`} className="-mt-1 -mr-1 grid size-10 shrink-0 place-items-center border border-ink text-ink transition-colors hover:bg-ink hover:text-white" data-testid="quick-add">
              <Plus size={18} aria-hidden />
            </button>
          )}
        </div>
        {/* Store-wide promises, switched on by the layout (data-ship24 / data-cod on <main>) while they're true. */}
        {p.inStock && (
          <p className="perk-line mt-0.5 items-center gap-x-2 text-xs font-semibold text-pine">
            <span className="perk-ship items-center gap-1"><PackageCheck size={12} aria-hidden />Ships in 24 hrs</span>
            {p.codAllowed && <span className="perk-cod items-center gap-1"><Banknote size={12} aria-hidden />COD</span>}
          </p>
        )}
        {p.setOf2 && <p className="text-[11px] text-ink-soft">Set of top + bottom{p.piecePrice ? ` · or ${money(p.piecePrice)} a piece` : ""}</p>}
        {p.pack
          ? <p className="mt-0.5 inline-block bg-gold-soft px-1.5 py-0.5 text-[11px] font-semibold text-maroon" data-testid="card-pack">{(p.minPieces ?? 1) > 1 ? `Pack of ${p.pack.pieces} · pick your colours` : `${p.pack.pieces} for ${money(p.pack.price)} · pick your colours`}</p>
          : p.readyPacks?.length
            // Ready-made packs: the price above is for the smallest pack, so say so on the card.
            ? <p className="mt-0.5 inline-block bg-gold-soft px-1.5 py-0.5 text-[11px] font-semibold text-maroon" data-testid="card-ready-pack">{p.readyPacks.length > 1 ? `Pack of ${p.readyPacks.slice(0, -1).join(", ")} or ${p.readyPacks.at(-1)}`
                // The name already says "Pack of 4": say what each piece costs instead of repeating it.
                : new RegExp(`\\b(pack of ${p.readyPacks[0]}|combo)\\b`, "i").test(p.name) ? `${money(Math.round(p.price / p.readyPacks[0] / 100) * 100)} a piece` : `Pack of ${p.readyPacks[0]}`}</p>
            : (p.minPieces ?? 1) > 1 && <p className="mt-0.5 inline-block bg-sand-soft px-1.5 py-0.5 text-[11px] font-semibold">Sold in {p.minPieces}s · mix any sizes</p>}
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
          {p.colors.length > 1 && p.pack ? <span className="text-ink-soft">{p.colors.length} colours</span> : p.colors.length > 1 && (
            <span className="flex items-center gap-1" aria-label={`${p.colors.length} colours`}>
              {p.colors.slice(0, 4).map((c) => <span key={c.name} title={c.name} className="size-3 rounded-full ring-1 ring-black/15" style={{ background: c.hex ?? "#ddd" }} />)}
              {p.colors.length > 4 && <span className="text-ink-soft">+{p.colors.length - 4}</span>}
            </span>
          )}
          {p.comingSoon || soldOut ? <span className="flex items-center gap-1 text-slate"><Bell size={11} aria-hidden />Notify me</span>
            // Only when it's really low: on nearly every card it meant nothing and hid "Free delivery".
            : p.lowStock && p.showStockCount && p.totalStock <= 3 ? <span className="text-madder">Only {p.totalStock} left</span>
            // Delivery is free store-wide (said once in the perks strip); a card only mentions a delivery charge.
            : !p.freeDelivery && p.deliveryCharge > 0 ? <span className="text-ink-soft">Delivery {money(p.deliveryCharge)}</span> : null}
        </div>
      </div>
    </article>
  );
}
