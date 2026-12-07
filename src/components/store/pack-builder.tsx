"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { money } from "@/lib/format";
import { useCart } from "./cart-context";
import { track } from "./tracker";

type Variant = { id: string; option1: string; option2: string; colorHex: string | null; stock: number; price: number; mrp: number };
export type Pack = { pieces: number; price: number };

/**
 * Make-your-own pack: ① how many pieces (each pack size has its price), ② the size, ③ a colour for each
 * piece. Every piece goes into the cart as its own colour and size; the cart charges the pack price.
 */
export function PackBuilder({ productId, name, packs, singles, variants, sizeLabel, sizeHeights, maxPerOrder, maxPerCustomer, initialSize, cannotPay, reassurance, onPrice, sizeGuide, onColour }: {
  productId: string; name: string; packs: Pack[]; singles: boolean; variants: Variant[]; sizeLabel: string;
  /** A colour was tapped: the page shows that colour's photos. */
  onColour?: (colour: string) => void;
  sizeHeights: Record<string, string>; maxPerOrder: number | null; maxPerCustomer?: number | null;
  /** From the link (?size=…), e.g. a Google Shopping ad for one size. */
  initialSize?: string;
  /** Prepaid-only while online payment is off: show why instead of buttons that would fail at checkout. */
  cannotPay?: boolean;
  /** "Cash on delivery · easy returns" line under the buttons, as on other listings. */
  reassurance?: React.ReactNode;
  /** Tells the page which price to show at the top: the chosen pack's. */
  onPrice: (p: { price: number; mrp: number; label: string }) => void;
  sizeGuide?: React.ReactNode;
}) {
  const router = useRouter();
  const { add } = useCart();
  const sizes = useMemo(() => [...new Set(variants.map((v) => v.option1))], [variants]);
  const colours = useMemo(() => {
    const m = new Map<string, string | null>();
    variants.forEach((v) => { if (!m.has(v.option2)) m.set(v.option2, v.colorHex); });
    return [...m].map(([c, hex]) => ({ name: c, hex }));
  }, [variants]);
  const options = useMemo(() => [...(singles ? [{ pieces: 1, price: 0 }] : []), ...packs].sort((a, b) => a.pieces - b.pieces), [packs, singles]);
  const cap = Math.min(maxPerOrder ?? Infinity, maxPerCustomer ?? Infinity);
  // Start on the smallest pack the order limit allows.
  const [n, setN] = useState(() => (options.find((k) => k.pieces > 1 && k.pieces <= cap) ?? options.find((k) => k.pieces <= cap) ?? options[0])?.pieces ?? 1);
  const [size, setSize] = useState(initialSize && sizes.includes(initialSize) ? initialSize : sizes.length === 1 ? sizes[0] : "");
  const [slots, setSlots] = useState<string[]>([]);
  const [error, setError] = useState("");

  const v = (s: string, c: string) => variants.find((x) => x.option1 === s && x.option2 === c);
  const inSize = (s: string) => colours.reduce((a, c) => a + Math.max(0, v(s, c.name)?.stock ?? 0), 0);
  const used = (c: string) => slots.filter((x) => x === c).length;
  const left = (c: string) => (size ? (v(size, c)?.stock ?? 0) - used(c) : 1);
  // The price of one piece in this size (dearest colour, as packs are charged), and its MRP.
  const one = (s: string) => Math.max(0, ...variants.filter((x) => x.option1 === s || !s).map((x) => x.price));
  const oneMrp = (s: string) => Math.max(0, ...variants.filter((x) => x.option1 === s || !s).map((x) => x.mrp));
  const priceOf = (k: { pieces: number; price: number }) => (k.pieces === 1 ? one(size) : Math.min(k.price, k.pieces * one(size)));

  const chosen = options.find((k) => k.pieces === n) ?? options[0];
  const total = chosen ? priceOf(chosen) : 0;
  const mrp = chosen ? Math.max(total, chosen.pieces * oneMrp(size)) : 0;
  const label = chosen ? (chosen.pieces === 1 ? "1 piece" : `Pack of ${chosen.pieces}`) : "";
  // Keep the page's price in step with the choice (the page shows it at the top).
  useEffect(() => { onPrice({ price: total, mrp, label }); }, [total, mrp, label, onPrice]);

  const choosePack = (k: number) => { setN(k); setSlots((s) => s.slice(0, k)); setError(""); };
  const chooseSize = (s: string) => {
    setSize(s); setError("");
    // Colours no longer in stock in the new size drop out of the pack.
    setSlots((xs) => { const out: string[] = []; for (const c of xs) if ((v(s, c)?.stock ?? 0) > out.filter((y) => y === c).length) out.push(c); return out; });
  };
  const tapColour = (c: string) => {
    setError("");
    onColour?.(c);
    if (slots.length >= n) { setError(`Your ${label.toLowerCase()} is full. Tap × on a piece to change it.`); return; }
    if (size && left(c) <= 0) { setError(`No more ${c} in ${size}.`); return; }
    setSlots((s) => [...s, c]);
  };
  const ready = Boolean(size) && slots.length === n;
  const go = (open: boolean) => {
    if (!size) { setError(`Please select a ${sizeLabel.toLowerCase()} first.`); document.getElementById("pack-size")?.scrollIntoView({ behavior: "smooth", block: "center" }); return false; }
    if (slots.length < n) {
      setError(`Pick ${n - slots.length} more ${n - slots.length === 1 ? "colour" : "colours"} for your ${label.toLowerCase()}.`);
      // The tap came from the bottom bar: bring the colours (and the message) into view.
      document.querySelector('[data-testid="pack-colours"]')?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    const counts = new Map<string, number>();
    for (const c of slots) counts.set(c, (counts.get(c) ?? 0) + 1);
    const lines = [...counts].map(([c, q]) => ({ v: v(size, c), q })).filter((x) => x.v);
    // The cart drawer opens once, after the whole pack is in.
    lines.forEach((x, i) => add(x.v!.id, x.q, { open: open && i === lines.length - 1 }));
    track("add_to_cart", `${name} · ${label} · ${size} · ${slots.join(", ")}`, productId);
    if (open) setSlots([]);
    return true;
  };

  // Steps numbered by what's actually shown: 1. How many (if a choice), 2. Size (if a choice), 3. Colours.
  const shownSteps = [options.length > 1, sizes.length > 1 || sizes[0] !== "Free size", true];
  const step = (i: number) => (shownSteps.filter(Boolean).length > 1 ? `${shownSteps.slice(0, i + 1).filter(Boolean).length}. ` : "");
  return (
    <div data-testid="pack-builder">
      {/* One pack size only (Pick any 3): nothing to choose, so no step for it. */}
      {options.length > 1 && <fieldset className="mt-5">
        <legend className="mb-2 text-xs font-bold tracking-[0.08em] uppercase">{step(0)}How many pieces?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {options.map((k) => {
            const p = priceOf(k), off = k.pieces > 1 ? k.pieces * one(size) - p : 0;
            const tooMany = k.pieces > cap;
            return (
              <button key={k.pieces} type="button" aria-pressed={k.pieces === n} disabled={tooMany} onClick={() => choosePack(k.pieces)}
                className={`rounded-sm border p-2.5 text-left disabled:opacity-40 ${k.pieces === n ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"}`}>
                <b className="block text-sm">{k.pieces === 1 ? "1 piece" : `Pack of ${k.pieces}`}</b>
                <span className="block text-lg font-bold leading-tight">{money(p)}</span>
                <span className={`block text-xs ${k.pieces === n ? "text-white/80" : "text-ink-soft"}`}>{k.pieces > 1 ? `${money(Math.round(p / k.pieces / 100) * 100)} each` : "Single"}{off > 0 && <b className={k.pieces === n ? "text-white" : "text-pine"}> · save {money(off)}</b>}</span>
              </button>
            );
          })}
        </div>
      </fieldset>}

      {sizes.length === 1 && sizes[0] === "Free size" && <p data-testid="free-size" className="mt-5 text-xs font-bold tracking-[0.08em] uppercase">{sizeLabel}: <span className="font-semibold normal-case tracking-normal text-ink-soft">Free size</span></p>}
      {(sizes.length > 1 || sizes[0] !== "Free size") && (
        <fieldset id="pack-size" className="mt-5">
          <legend className="mb-2 flex w-full items-center justify-between gap-3 text-xs font-bold tracking-[0.08em] uppercase"><span>{step(1)}{size ? sizeLabel : `Select ${sizeLabel.toLowerCase()}`}</span><span className="tracking-normal normal-case">{sizeGuide}</span></legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => {
              const out = inSize(s) < n;
              const h = sizeHeights[s];
              return (
                <button key={s} type="button" aria-pressed={s === size} aria-label={`${s}${h ? `, ${h} cm` : ""}${out ? `, not enough for a ${n === 1 ? "piece" : `pack of ${n}`}` : ""}`} disabled={inSize(s) === 0} onClick={() => chooseSize(s)}
                  className={`min-h-11 min-w-12 border px-3.5 text-sm font-semibold disabled:opacity-40 ${h ? "py-1.5 leading-tight" : "py-2.5"} ${s === size ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"} ${out ? "text-ink/40 line-through" : ""}`}>
                  {s}{h && <span className={`block text-[11px] font-medium ${s === size ? "text-white/80" : "text-ink-soft"}`}>{h} cm</span>}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset className="mt-5" data-testid="pack-colours">
        <legend className="mb-2 text-xs font-bold tracking-[0.08em] uppercase">{step(2)}Pick a colour for each piece <span className="tracking-normal normal-case text-ink-soft" aria-live="polite">({slots.length} of {n} chosen)</span></legend>
        <ol className="mb-3 flex flex-wrap gap-2" aria-label="Your pack">
          {Array.from({ length: n }).map((_, i) => {
            const c = slots[i];
            const hex = colours.find((x) => x.name === c)?.hex;
            return (
              <li key={i} className={`flex min-h-11 items-center gap-2 rounded-sm border px-2.5 text-sm ${c ? "border-ink bg-white" : "border-dashed border-[#bdbdbd] text-ink-soft"}`}>
                <span className="text-xs text-ink-soft">{i + 1}</span>
                {c ? <><span aria-hidden className="size-5 rounded-full border border-black/15" style={{ background: hex ?? "#ddd" }} /><span className="font-medium">{c}</span>
                  <button type="button" aria-label={`Remove ${c} (piece ${i + 1})`} className="grid size-7 place-items-center rounded-full hover:bg-sand" onClick={() => setSlots((s) => s.filter((_, j) => j !== i))}><X size={14} /></button></>
                  : <span>Empty</span>}
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap gap-2.5">
          {colours.map((c) => {
            const none = size ? (v(size, c.name)?.stock ?? 0) <= 0 : !variants.some((x) => x.option2 === c.name && x.stock > 0);
            const full = !none && size !== "" && left(c.name) <= 0;
            return (
              <button key={c.name} type="button" disabled={none} aria-label={`Add ${c.name}${none ? ", sold out" : full ? ", none left in this size" : ""}`} onClick={() => tapColour(c.name)}
                className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm font-semibold disabled:text-ink/40 disabled:line-through ${full ? "opacity-50" : ""} border-[#cfcfcf] hover:enabled:border-ink`}>
                <span aria-hidden className="size-5 shrink-0 rounded-full border border-black/15" style={{ background: c.hex ?? "#ddd" }} />{c.name}
                {used(c.name) > 0 && <span className="rounded-full bg-ink px-1.5 text-xs text-white">×{used(c.name)}</span>}
              </button>
            );
          })}
        </div>
        {slots.length > 0 && slots.length < n && (
          <button type="button" className="mt-2 text-sm font-medium underline" onClick={() => {
            const c = slots[slots.length - 1];
            const room = size ? Math.max(0, left(c)) : n;
            setSlots((s) => [...s, ...Array(Math.min(n - s.length, room)).fill(c)]);
          }}>Fill the rest with {slots[slots.length - 1]}</button>
        )}
      </fieldset>

      {error && <p className="mt-3 text-sm font-medium text-clay" role="alert">{error}</p>}
      {cannotPay ? <p className="mt-4 rounded-sm border border-line bg-sand-soft p-3 text-sm font-medium">This item is prepaid only, and online payment opens soon. Please check back shortly.</p> : <>
      {ready && <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-pine"><Check size={16} aria-hidden /> {label}{/^free\s*size$/i.test(size) ? "" : `, ${sizeLabel.toLowerCase()} ${size}`}: {money(total)}. The pack price is applied in your cart.</p>}
      <div className="mt-4 hidden gap-3 md:flex">
        <button type="button" onClick={() => go(true)} className="btn btn-white flex-1" data-testid="pack-add">Add pack to cart</button>
        <button type="button" onClick={() => { if (go(false)) router.push("/checkout"); }} className="btn btn-primary flex-1">Buy now</button>
      </div>
      {reassurance}
      {/* Phones: the same two buttons, pinned to the bottom of the screen like the page's own buy bar. */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-line bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="min-w-14"><p className="text-lg leading-none font-bold">{money(total)}</p><span className="text-xs text-ink-soft">{label}</span></div>
        <button type="button" onClick={() => go(true)} className="btn btn-white flex-1 px-2">Add to cart</button>
        <button type="button" onClick={() => { if (go(false)) router.push("/checkout"); }} className="btn btn-primary flex-1 px-2">Buy now</button>
      </div>
      </>}
    </div>
  );
}
