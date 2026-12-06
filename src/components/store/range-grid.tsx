"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ProductCard as Card } from "@/lib/catalog";
import { ProductCard } from "./product-card";

/**
 * The home page's product section: one grid with a tab per range (All, Kids', Men's, Women's...), so a
 * small catalogue fills the screen instead of leaving half-empty rows, and a new range gets a tab by itself.
 */
export function RangeGrid({ title, tabs, wished = [] }: { title: string; tabs: { label: string; href: string; items: Card[]; count: number }[]; wished?: string[] }) {
  const shown = tabs.filter((t) => t.items.length > 0);
  const [i, setI] = useState(0);
  const tab = shown[Math.min(i, shown.length - 1)];
  if (!tab) return null;
  return (
    <section className="container-x pt-12 sm:pt-16" aria-label={title} data-testid="range-grid">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <h2 className="text-[2rem] sm:text-5xl">{title}</h2>
        <Link href={tab.href} className="link-quiet pb-1">View all</Link>
      </div>
      {shown.length > 1 && (
        <div className="scrollbar-none -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Show">
          {shown.map((t, n) => (
            <button key={t.label} type="button" aria-pressed={t === tab} onClick={() => setI(n)}
              className={`min-h-11 shrink-0 border px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase ${t === tab ? "border-ink bg-ink text-white" : "border-[#cfcfcf] hover:border-ink"}`}>
              {t.label} <span className={t === tab ? "text-white/70" : "text-ink-soft"}>{t.count}</span>
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {/* Phones show three rows (6 styles) so the page stays short; the button below opens the rest. */}
        {tab.items.map((p, n) => <div key={p.id} className={n >= 6 ? "max-sm:hidden" : undefined}><ProductCard p={p} wished={wished.includes(p.id)} /></div>)}
      </div>
      <div className="mt-6 flex justify-center">
        <Link href={tab.href} className="btn btn-white">Shop all {tab.label === "All" ? "products" : tab.label.toLowerCase()} <ArrowRight size={16} aria-hidden /></Link>
      </div>
    </section>
  );
}
