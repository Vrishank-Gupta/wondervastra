"use client";
import Image from "next/image";
import Link from "next/link";
import { EmptyLinks } from "./empty-links";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { money, shownLabel } from "@/lib/format";
import { useCart } from "./cart-context";
import { OfferProgress } from "./offer-progress";
import { CartDeliveryNote } from "./delivery-check";
import { useQuote } from "./use-quote";
import { CartLines } from "./cart-lines";

export function QtyStepper({ qty, max, onChange, label }: { qty: number; max: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-xs border border-line" role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" className="grid size-10 place-items-center disabled:opacity-30" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => onChange(qty - 1)}><Minus size={16} /></button>
      <span className="w-7 text-center text-sm font-medium" aria-live="polite">{qty}</span>
      <button type="button" className="grid size-10 place-items-center disabled:opacity-30" aria-label="Increase quantity" disabled={qty >= max} onClick={() => onChange(qty + 1)}><Plus size={16} /></button>
    </div>
  );
}

export function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, setQty, remove, coupon } = useCart();
  const { quote } = useQuote(items, { coupon, enabled: drawerOpen });

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;
  return (
    <div className="fixed inset-0 z-50 no-print" role="dialog" aria-modal="true" aria-label="Your cart">
      <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawerOpen(false)} />
      <aside className="slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory">
        <header className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-xl">Your cart{items.length > 0 && <span className="ml-1.5 text-base font-normal text-ink-soft">({items.reduce((a, i) => a + i.qty, 0)})</span>}</h2>
          <button aria-label="Close cart" className="-mr-2 grid size-11 place-items-center" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
        </header>
        {!items.length ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingBag size={36} strokeWidth={1.25} aria-hidden />
            <p className="font-display text-2xl">Your cart is empty</p>
            <EmptyLinks onPick={() => setDrawerOpen(false)} />
            <Link href="/shop" className="btn btn-primary mt-2" onClick={() => setDrawerOpen(false)}>See everything</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {quote && <OfferProgress quote={quote} />}
              <CartDeliveryNote />
              {quote && <CartLines views={quote.views} setQty={setQty} remove={remove} compact onNavigate={() => setDrawerOpen(false)} />}
              {!quote && <div className="h-28 animate-pulse rounded-sm bg-white/70" />}
            </div>
            <footer className="space-y-2 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {quote && (
                <>
                  {quote.mrpTotal > quote.subtotal && <div className="flex justify-between text-sm text-ink-soft"><span>Items at MRP</span><s>{money(quote.mrpTotal)}</s></div>}
                  <div className="flex justify-between text-sm"><span>Subtotal</span><span className="font-medium">{money(quote.subtotal)}</span></div>
                  {quote.packSaving > 0 && <div className="flex justify-between text-sm text-pine"><span>Pack price</span><span className="font-medium">−{money(quote.packSaving)}</span></div>}
                  {quote.offer && <div className="flex justify-between text-sm text-pine"><span>{quote.offer.name}</span><span className="font-medium">−{money(quote.offer.discount)}</span></div>}
                  {quote.coupon && quote.coupon.discount > 0 && <div className="flex justify-between text-sm text-pine"><span>Coupon {quote.coupon.code}</span><span className="font-medium">−{money(quote.coupon.discount)}</span></div>}
                  <div className="flex justify-between text-sm"><span>Delivery</span><span className="font-medium">{quote.shipping === 0 ? "FREE" : money(quote.shipping)}</span></div>
                  <div className="flex justify-between border-t border-line pt-2 text-base font-medium"><span>Total</span><span>{money(quote.total)}</span></div>
                  {quote.totalSavings > 0 && <p className="text-center text-sm text-pine">You&apos;re saving {money(quote.totalSavings)}</p>}
                </>
              )}
              {quote?.minimumIssue
                ? <p role="alert" data-testid="minimum-issue" className="rounded-sm bg-clay-soft p-2.5 text-sm font-medium">{quote.minimumIssue}</p>
                : <Link href="/checkout" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-full">Checkout</Link>}
              <p className="mt-2 text-center text-[11px] text-ink-soft">Secure checkout<span className="perk-cod">&nbsp;· Cash on delivery</span><span className="perk-ship">&nbsp;· Ships in 24 hrs</span></p>
              <Link href="/cart" onClick={() => setDrawerOpen(false)} className="block py-1 text-center text-sm font-medium underline">View full cart</Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
