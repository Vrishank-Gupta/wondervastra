"use client";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { QuoteLineView } from "@/lib/cart";
import { money, shownLabel } from "@/lib/format";
import { QtyStepper } from "./cart-drawer";

type Props = { views: QuoteLineView[]; setQty: (id: string, n: number) => void; remove: (id: string) => void; compact?: boolean; onNavigate?: () => void };

/**
 * The cart's lines, the same in the drawer and on the cart page. A make-your-own pack ("Pick any 3") shows as one
 * group with its pack price, its colours listed under it, and a clear note if taking one out loses the pack price.
 */
export function CartLines({ views, setQty, remove, compact = false, onNavigate }: Props) {
  // Lines of a pack listing together, where its first line is; everything else in cart order.
  const groups: { productId: string; pack: boolean; lines: QuoteLineView[] }[] = [];
  for (const v of views) {
    const g = v.packs ? groups.find((x) => x.pack && x.productId === v.productId) : null;
    if (g) g.lines.push(v); else groups.push({ productId: v.productId, pack: Boolean(v.packs), lines: [v] });
  }
  const img = compact ? "h-24 w-20" : "h-28 w-24";
  return (
    <div className={compact ? "space-y-3" : "space-y-3"} data-testid="cart-lines">
      {groups.map((g) => g.pack ? <PackGroup key={g.productId} lines={g.lines} {...{ setQty, remove, compact, onNavigate, img }} /> : g.lines.map((l) => (
        <div key={l.variantId} className={compact ? "flex gap-3 border-b border-line pb-3" : "flex gap-3 rounded-sm border border-line bg-white p-3"}>
          <Link href={`/p/${l.slug}`} onClick={onNavigate} className={`relative ${img} shrink-0 overflow-hidden rounded-sm border border-line bg-sand-soft`}>{l.image && <Image src={l.image} alt="" fill sizes="96px" className="object-cover" />}</Link>
          <div className="min-w-0 flex-1">
            <Link href={`/p/${l.slug}`} onClick={onNavigate} className={`line-clamp-2 leading-snug font-medium hover:underline ${compact ? "text-sm" : ""}`}>{l.name}</Link>
            {shownLabel(l.name, l.variantLabel) && <p className="mt-0.5 text-xs text-ink-soft">{shownLabel(l.name, l.variantLabel)}</p>}
            {l.deliveryMode !== "free" && l.deliveryCharge > 0 && <p className="text-xs font-medium">{`Delivery ${money(l.deliveryCharge)}`}</p>}
            {l.issue && <p className="mt-1 text-xs font-medium text-clay">{l.issue}</p>}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              {l.qty > 0 ? <QtyStepper qty={l.qty} max={l.maxQty} label={l.name} onChange={(n) => setQty(l.variantId, n)} /> : <span />}
              <div className="flex items-center gap-1">
                {l.qty > 0 && <Price l={l} />}
                <button aria-label={`Remove ${l.name}`} className="grid size-10 place-items-center text-ink-soft hover:text-clay" onClick={() => remove(l.variantId)}><Trash2 size={17} /></button>
              </div>
            </div>
          </div>
        </div>
      )))}
    </div>
  );
}

/** Line total, with the MRP struck through and the price each when there's more than one. */
function Price({ l }: { l: QuoteLineView }) {
  return (
    <span className="text-right leading-tight">
      <span className="block text-sm font-semibold">{money(l.lineTotal)}</span>
      {l.unitMrp > l.unitPrice && <s className="block text-[11px] text-ink-soft">{money(l.unitMrp * l.qty)}</s>}
      {l.qty > 1 && <span className="block text-[11px] text-ink-soft">{money(l.unitPrice)} each</span>}
    </span>
  );
}

function PackGroup({ lines, setQty, remove, compact, onNavigate, img }: Omit<Props, "views"> & { lines: QuoteLineView[]; img: string }) {
  const first = lines[0];
  const packs = first.packs!;
  const pieces = lines.reduce((a, l) => a + l.qty, 0);
  const smallest = packs[0];
  const total = lines.reduce((a, l) => a + l.lineTotal - l.packShare, 0);
  const saving = lines.reduce((a, l) => a + l.packShare, 0);
  // Only where the pack is the only way to buy (Pick any 3): elsewhere single pieces are fine.
  const short = first.minPieces > 1 && pieces < smallest.pieces ? smallest.pieces - pieces : 0;
  return (
    <div className={compact ? "border-b border-line pb-3" : "rounded-sm border border-line bg-white p-3"} data-testid="cart-pack">
      <div className="flex gap-3">
        <Link href={`/p/${first.slug}`} onClick={onNavigate} className={`relative ${img} shrink-0 overflow-hidden rounded-sm border border-line bg-sand-soft`}>{first.image && <Image src={first.image} alt="" fill sizes="96px" className="object-cover" />}</Link>
        <div className="min-w-0 flex-1">
          <Link href={`/p/${first.slug}`} onClick={onNavigate} className={`line-clamp-2 leading-snug font-medium hover:underline ${compact ? "text-sm" : ""}`}>{first.name}</Link>
          <p className="mt-0.5 text-xs text-ink-soft">{pieces} {pieces === 1 ? "piece" : "pieces"}{saving > 0 ? <> · pack price, <span className="font-semibold text-pine">you save {money(saving)}</span></> : null}</p>
          <p className="mt-1 text-sm font-semibold">{money(total)}</p>
        </div>
      </div>
      <ul className="mt-2 divide-y divide-line border-t border-line">
        {lines.map((l) => {
          const label = shownLabel(l.name, l.variantLabel) || l.variantLabel;
          return (
            <li key={l.variantId} className="flex items-center justify-between gap-2 py-1.5">
              <span className="min-w-0 text-sm">{label}{l.issue && !short && <span className="block text-xs font-medium text-clay">{l.issue}</span>}</span>
              <span className="flex items-center gap-1">
                {l.qty > 0 && <QtyStepper qty={l.qty} max={l.maxQty} label={`${label}, ${first.name}`} onChange={(n) => setQty(l.variantId, n)} />}
                <button aria-label={`Remove ${label} from ${first.name}`} className="grid size-10 place-items-center text-ink-soft hover:text-clay" onClick={() => remove(l.variantId)}><Trash2 size={17} /></button>
              </span>
            </li>
          );
        })}
      </ul>
      {short > 0 && (
        <p role="alert" className="mt-2 rounded-sm bg-clay-soft p-2.5 text-xs font-medium" data-testid="pack-short">
          This pack needs {smallest.pieces} pieces for {money(smallest.price)}: add {short} more {short === 1 ? "colour" : "colours"}.{" "}
          <Link href={`/p/${first.slug}`} onClick={onNavigate} className="font-semibold underline">Choose {short === 1 ? "one" : short}</Link>
        </p>
      )}
    </div>
  );
}
