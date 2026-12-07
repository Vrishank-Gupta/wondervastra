"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Quote, Star, Store } from "lucide-react";
import type { Story } from "@/lib/stories";

const Stars = ({ n, size = 15 }: { n: number; size?: number }) => (
  <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={size} aria-hidden className={i < n ? "fill-gold-light text-gold-light" : "text-line"} />)}
  </span>
);

const BADGE = {
  order: { icon: BadgeCheck, text: "Verified buyer" },
  shop: { icon: Store, text: "Bought at our shop" },
  online: { icon: null, text: "Customer" },
} as const;

function StoryCard({ s }: { s: Story }) {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  // "Read more" only when the words don't fit in the card.
  useEffect(() => { const el = text.current; if (el) setLong(el.scrollHeight > el.clientHeight + 2); }, []);
  const b = BADGE[s.boughtAt];
  const pill = s.product && <span className="max-w-[85%] truncate rounded-full bg-maroon px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-white uppercase">{s.product}</span>;
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-[#eadfca] bg-white" data-testid="story">
      {s.photo ? (
        <div className="relative aspect-[4/3] w-full bg-sand">
          <Image src={s.photo} alt={`${s.name}${s.product ? ` with ${s.product}` : ""}`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 85vw" className="object-cover" />
          {pill && <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)]">{pill}</span>}
        </div>
      ) : (
        // No photo: their words, big, in the photo's place, so every card in the row lines up.
        <div className="relative flex aspect-[4/3] w-full flex-col bg-maroon px-5 pt-5 pb-12 text-white">
          <Quote size={30} className="shrink-0 fill-gold-light text-gold-light" aria-hidden />
          <blockquote className="mt-2 min-h-0 flex-1 overflow-hidden">
            <p ref={s.photo ? undefined : text} className="line-clamp-5 text-lg leading-snug font-medium sm:text-xl">{s.body}</p>
          </blockquote>
          {pill && <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] [&>span]:bg-white [&>span]:text-maroon">{pill}</span>}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <figcaption className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <b className="text-lg leading-tight">{s.name}</b>
          <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-medium text-maroon">
            {b.icon && <b.icon size={13} aria-hidden />}{b.text}
          </span>
        </figcaption>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-ink-soft"><Stars n={s.rating} />{s.city && <span>{s.city}</span>}</div>
        {s.title && <p className="mt-3 font-display text-xl leading-snug text-maroon">{s.title}</p>}
        {s.photo ? (
          <blockquote className="mt-2 flex-1">
            <p ref={s.photo ? text : undefined} className={`text-[15px] leading-relaxed whitespace-pre-line ${open ? "" : "line-clamp-4"}`}>{s.body}</p>
          </blockquote>
        ) : (
          // The words are already up top; the full text opens here when it didn't fit there.
          <div className="flex-1">
            {open && <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line" aria-live="polite">{s.body}</p>}
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {long ? <button type="button" className="text-sm font-bold text-maroon underline underline-offset-4" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Show less" : "Read more"}</button> : <span />}
          {s.productSlug && <Link href={`/p/${s.productSlug}`} className="inline-flex min-h-10 items-center text-xs font-bold tracking-[0.06em] uppercase underline underline-offset-4 hover:text-madder">Shop this</Link>}
        </div>
      </div>
    </figure>
  );
}

/**
 * The home page's customer stories: a swipeable row of cards the owner picked in admin, with the
 * average rating, arrows and "2 / 8" to show there's more, and a link for anyone to share their own.
 */
export function StoriesCarousel({ stories, stats }: { stories: Story[]; stats: { avg: number; n: number } }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => {
      const [a, b] = [el.children[0], el.children[1]] as (HTMLElement | undefined)[];
      const step = a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
      setPerView(Math.max(1, Math.round(el.clientWidth / step)));
      setAt(Math.round(el.scrollLeft / step));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, []);
  const pages = Math.max(1, stories.length - perView + 1);
  // Scroll the next (or previous) card to the start; the browser keeps it lined up with the snap points.
  const go = (dir: number) => {
    const el = row.current;
    const card = el?.children[Math.min(pages - 1, Math.max(0, at + dir))] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft, behavior: "smooth" });
  };
  const arrow = "grid size-11 place-items-center rounded-full border border-[#d9c9a6] bg-white text-maroon transition disabled:opacity-35 hover:enabled:bg-maroon hover:enabled:text-white";
  const controls = pages > 1 && (
    <div className="flex items-center gap-3">
      <button type="button" className={arrow} aria-label="Previous stories" disabled={at <= 0} onClick={() => go(-1)}><ArrowLeft size={18} /></button>
      <span className="min-w-12 text-center text-sm text-ink-soft tabular-nums" aria-live="polite">{Math.min(at + 1, pages)} / {pages}</span>
      <button type="button" className={arrow} aria-label="Next stories" disabled={at >= pages - 1} onClick={() => go(1)}><ArrowRight size={18} /></button>
    </div>
  );
  return (
    <section className="mt-12 bg-gold-soft py-12 sm:mt-16 sm:py-16" aria-label="What our customers say" data-testid="stories">
      {/* One set of arrows: beside the heading on wider screens, under the cards on phones. */}
      <div className="container-x grid grid-cols-[1fr_auto] gap-x-6">
        <div className="col-span-2 mb-6 sm:col-span-1">
          <h2 className="text-[2rem] leading-tight text-maroon sm:text-5xl">Loved by families</h2>
          {stats.n >= 5 ? (
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm"><Stars n={Math.round(stats.avg)} size={17} /><b className="text-base">{stats.avg.toFixed(1)}/5</b><span className="text-ink-soft">· from {stats.n} customers</span></p>
          ) : <p className="mt-2 text-sm text-ink-soft">Real words from people who bought from us, online and at our shop.</p>}
        </div>
        {controls && <div className="col-start-1 row-start-3 mt-5 sm:col-start-2 sm:row-start-1 sm:mt-0 sm:mb-6 sm:self-end">{controls}</div>}
        {stories.length > 0 && (
          <div ref={row} className="scrollbar-none col-span-2 row-start-2 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:scroll-px-0 sm:px-0" tabIndex={-1}>
            {stories.map((s) => (
              <div key={s.id} className="w-[84%] shrink-0 snap-start sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-24px)/3)]"><StoryCard s={s} /></div>
            ))}
          </div>
        )}
        <div className="col-span-2 row-start-4 mt-5 flex justify-end sm:row-start-3">
          <Link href="/feedback" className="btn btn-white" data-testid="share-story">Bought from us? Share your experience <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
