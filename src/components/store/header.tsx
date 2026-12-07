"use client";
import { track } from "./tracker";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronRight, Heart, Home, LayoutGrid, Menu, Search, ShoppingBag, User, X, Snowflake } from "lucide-react";
import { money } from "@/lib/format";
import { useCart } from "./cart-context";
import { Logo } from "../brand-logo";
import { rangesFor, shortRange, rangeHref } from "@/lib/ranges";

export { Logo };

type Suggestion = { name: string; slug: string; image: string | null; price: number; category: string };

function SearchBox({ autoFocus, onDone }: { autoFocus?: boolean; onDone?: () => void }) {
  const router = useRouter();
  const path = usePathname();
  const [q, setQ] = useState("");
  const [data, setData] = useState<{ items: Suggestion[]; total: number; categories: { name: string; href: string }[] }>({ items: [], total: 0, categories: [] });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLFormElement>(null);

  // On the results page the box shows what was searched for.
  useEffect(() => { if (path === "/shop") setQ(new URLSearchParams(window.location.search).get("q") ?? ""); }, [path]);
  useEffect(() => {
    setActive(-1);
    if (q.trim().length < 2) { setData({ items: [], total: 0, categories: [] }); return; }
    const ctl = new AbortController();
    const t = setTimeout(async () => {
      try {
        // A slower, older answer can't replace a newer one: the old request is cancelled.
        const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`, { signal: ctl.signal });
        if (res.ok) { setData(await res.json()); setOpen(true); }
      } catch { /* cancelled */ }
    }, 180);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [q]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const all = `/shop?q=${encodeURIComponent(q.trim())}`;
  // Everything the arrow keys move through: matching ranges, products, then "See all".
  const options = [...data.categories.map((c) => ({ href: c.href })), ...data.items.map((r) => ({ href: `/p/${r.slug}` })), ...(data.total ? [{ href: all }] : [])];
  const go = (href: string) => { setOpen(false); onDone?.(); router.push(href); };
  const showing = open && q.trim().length >= 2;
  const uid = useId();
  const optId = (i: number) => `${uid}-opt-${i}`;

  return (
    <form ref={box} role="search" className="relative w-full" onSubmit={(e) => {
      e.preventDefault();
      if (active >= 0 && options[active]) return go(options[active].href);
      if (!q.trim()) return;
      track("search", q.trim());
      go(all);
    }}>
      <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-soft" />
      <input
        type="search" enterKeyHint="search" autoComplete="off" aria-label="Search products" autoFocus={autoFocus} value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => options.length && setOpen(true)}
        role="combobox" aria-expanded={showing} aria-controls={`${uid}-list`} aria-autocomplete="list" aria-activedescendant={active >= 0 ? optId(active) : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((i) => Math.min(options.length - 1, i + 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(-1, i - 1)); }
          else if (e.key === "Escape") { setOpen(false); setActive(-1); }
        }}
        placeholder="Search products" className="w-full border border-transparent bg-sand py-2.5 pr-3 pl-10 text-base outline-none transition-colors placeholder:text-ink-soft focus:border-ink focus:bg-white md:text-sm"
      />
      {showing && (
        <div id={`${uid}-list`} role="listbox" aria-label="Suggestions" className="pop-in absolute top-full right-0 left-0 z-40 mt-1 overflow-hidden border border-line bg-white shadow-xl shadow-black/10 md:left-auto md:w-[26rem]" data-testid="search-suggestions">
          {data.total === 0 && data.categories.length === 0 && <p className="p-4 text-sm text-ink-soft">No matches for “{q}”. Try a brand, or words like “socks” or “leggings”.</p>}
          {data.categories.map((c, i) => (
            <Link key={c.href} id={optId(i)} role="option" aria-selected={active === i} href={c.href} onClick={() => { setOpen(false); onDone?.(); }}
              className={`flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 text-sm font-semibold ${active === i ? "bg-sand-soft" : "hover:bg-sand-soft"}`}>
              <span>{c.name}</span><span aria-hidden>→</span>
            </Link>
          ))}
          {data.items.map((r, j) => {
            const i = data.categories.length + j;
            return (
              <Link key={r.slug} id={optId(i)} role="option" aria-selected={active === i} href={`/p/${r.slug}`} onClick={() => { setOpen(false); onDone?.(); }}
                className={`flex items-center gap-3 border-b border-line p-2.5 last:border-0 ${active === i ? "bg-sand-soft" : "hover:bg-sand-soft"}`}>
                <span className="relative h-14 w-11 shrink-0 overflow-hidden bg-sand-soft">{r.image && <Image src={r.image} alt="" fill sizes="44px" className="object-cover" />}</span>
                <span className="min-w-0 flex-1"><span className="line-clamp-2 text-sm leading-snug font-semibold">{r.name}</span><span className="block text-xs text-ink-soft">{r.category}</span></span>
                <span className="text-sm font-bold">{money(r.price)}</span>
              </Link>
            );
          })}
          {data.total > 0 && (
            <Link id={optId(options.length - 1)} role="option" aria-selected={active === options.length - 1} href={all} onClick={() => { setOpen(false); onDone?.(); track("search", q.trim()); }}
              className={`block px-3 py-3 text-center text-xs font-bold tracking-[0.08em] uppercase underline underline-offset-4 ${active === options.length - 1 ? "bg-sand-soft" : "hover:bg-sand-soft"}`}>
              See all {data.total} {data.total === 1 ? "result" : "results"}
            </Link>
          )}
        </div>
      )}
    </form>
  );
}

type NavCat = { id: string; name: string; slug: string; comingSoon?: boolean; parentId?: string | null; audience?: string | null };
const WHO = [{ key: "men", label: "Men" }, { key: "women", label: "Women" }, { key: "kids", label: "Kids" }] as const;
/** Men / Women / Kids, each with its main ranges and their sub-ranges (ranges for everyone go under each). */
function menus(categories: NavCat[]) {
  return WHO.map((w) => ({
    ...w,
    ranges: rangesFor(categories, w.key).map((m) => ({ ...m, subs: m.subs.filter((c) => !c.comingSoon) })),
  })).filter((w) => w.ranges.length > 0);
}

/** Desktop: a menu item that opens a panel of its ranges on hover, focus or tap; Esc closes it. */
function MegaItem({ m, active, className }: { m: ReturnType<typeof menus>[number]; active: boolean; className: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = () => { if (timer.current) clearTimeout(timer.current); setOpen(true); };
  // Keep the panel inside the window: it starts under its menu word and moves left if it would run off the right.
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    el.style.transform = "";
    const r = el.getBoundingClientRect();
    const over = r.right - (window.innerWidth - 16), under = 16 - r.left;
    if (over > 0) el.style.transform = `translateX(${-Math.min(over, r.left - 16)}px)`;
    else if (under > 0) el.style.transform = `translateX(${under}px)`;
  }, [open]);
  const hide = () => { if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 120); };
  return (
    // Keyboard: Tab moves past the menu words; Arrow-down opens one (focus goes to its first link), Esc closes it.
    <div className="relative flex" onMouseEnter={show} onMouseLeave={hide} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
        if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("a")?.focus()); }
      }}>
      <Link href={`/${m.key}`} className={className} aria-haspopup="true" aria-expanded={open}>{m.label}</Link>
      {open && (
        <div ref={panel} className="pop-in absolute top-full left-0 z-40 w-max max-w-[min(56rem,calc(100vw-2rem))] border border-line bg-white p-5 shadow-xl shadow-black/10" data-testid={`menu-${m.key}`}>
          <div className="grid auto-cols-[minmax(10rem,auto)] grid-flow-col gap-8">
            {m.ranges.map((r) => (
              <div key={r.slug}>
                <Link href={rangeHref(r.slug, m.key, [r.audience])} className="block text-[13px] font-bold tracking-[0.04em] uppercase hover:text-madder" onClick={() => setOpen(false)}>
                  {shortRange(r.name)}{r.comingSoon && <span className="ml-1.5 bg-gold-light px-1 py-0.5 align-middle text-[10px] leading-none text-wine">Soon</span>}
                </Link>
                {r.subs.length > 0 && <ul className="mt-2 space-y-1.5">{r.subs.map((sc) => <li key={sc.slug}><Link href={rangeHref(sc.slug, m.key, [r.audience, sc.audience])} className="text-sm text-ink-soft hover:text-ink hover:underline" onClick={() => setOpen(false)}>{sc.name}</Link></li>)}</ul>}
              </div>
            ))}
          </div>
          <Link href={`/${m.key}`} className="link-quiet mt-4 inline-block" onClick={() => setOpen(false)}>Shop all {m.label.toLowerCase()}</Link>
        </div>
      )}
    </div>
  );
}

/** Phones: Men / Women / Kids open in place to show their ranges. */
function MobileSection({ m }: { m: ReturnType<typeof menus>[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-4 py-4 text-sm font-bold tracking-[0.06em] uppercase">
        {m.label}<ChevronDown size={18} aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="bg-sand-soft pb-2">
          <li><Link href={`/${m.key}`} className="block px-6 py-2.5 text-sm font-semibold underline underline-offset-4">Shop all {m.label.toLowerCase()}</Link></li>
          {m.ranges.map((r) => (
            <li key={r.slug}>
              <Link href={rangeHref(r.slug, m.key, [r.audience])} className="block px-6 py-2.5 text-sm font-semibold">{shortRange(r.name)}{r.comingSoon && <span className="ml-2 bg-slate px-1.5 py-0.5 align-middle text-[11px] text-white">Soon</span>}</Link>
              {r.subs.length > 0 && <ul>{r.subs.map((sc) => <li key={sc.slug}><Link href={rangeHref(sc.slug, m.key, [r.audience, sc.audience])} className="block py-2 pr-6 pl-10 text-sm text-ink-soft">{sc.name}</Link></li>)}</ul>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AnnouncementBar({ items, winter = false, sale = false }: { items: string[]; winter?: boolean; sale?: boolean }) {
  if (!items.length) return null;
  const run = [...items, ...items, ...items];
  // A steady, readable pace (about 60 px a second) however many messages there are: each 11px capital with its
  // letter-spacing is roughly 9px wide, and each message adds about 54px of gap and separator.
  const width = run.reduce((a, t) => a + t.length * 9 + 54, 0);
  const duration = `${Math.round(width / 60)}s`;
  return (
    <div className={`overflow-hidden py-2 text-white no-print ${sale ? "bg-[#E3202A]" : "bg-ink"}`} role="region" aria-label="Offers">
      <ul className="sr-only">{items.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="marquee flex w-max" aria-hidden style={{ animationDuration: duration }}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {run.map((t, i) => <span key={i} className="flex items-center gap-6 pr-6 text-[11px] font-bold tracking-[0.12em] whitespace-nowrap uppercase">{t}{sale ? <span className="size-1.5 rounded-full bg-[#FFC83A]" /> : winter ? <Snowflake size={12} strokeWidth={2} className="text-white/70" /> : <span className="size-1 rounded-full bg-madder" />}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Header({ categories, announcements, loggedIn, winter = false, sale, ribbon }: { categories: NavCat[]; announcements: string[]; loggedIn: boolean; winter?: boolean; /** Name of a running campaign: the menu's Sale link becomes a red button. */ sale?: string; /** Campaign band kept in view under the sticky header. */ ribbon?: React.ReactNode }) {
  const { count, ready, setDrawerOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setMenu(false); setSearchOpen(false); }, [pathname]);
  // The phone menu as a proper sheet: Esc closes it, the page behind stays still, focus goes in and comes back.
  const menuBtn = useRef<HTMLButtonElement>(null);
  const menuClose = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuClose.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", key);
    const btn = menuBtn.current;
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); btn?.focus(); };
  }, [menu]);
  const navLink = (active: boolean) => `whitespace-nowrap border-b-2 py-3 text-[12px] font-bold tracking-[0.02em] xl:tracking-[0.08em] uppercase transition-colors hover:border-ink ${active ? "border-ink" : "border-transparent"}`;
  const badge = ready && count > 0 && <span className="absolute -top-0.5 -right-0.5 grid min-w-[18px] place-items-center rounded-full bg-madder px-1 text-[11px] leading-[18px] font-bold text-white">{count}</span>;

  return (
    <>
      <AnnouncementBar items={announcements} winter={winter} sale={Boolean(sale)} />
      <header className="sticky top-0 z-30 border-b border-line bg-white no-print">
        <div className="container-x flex items-center gap-3 py-3 lg:gap-8">
          <button ref={menuBtn} aria-label="Open menu" aria-expanded={menu} className="-ml-2 grid size-11 place-items-center lg:hidden" onClick={() => setMenu(true)}><Menu size={24} /></button>
          <Link href="/" aria-label="WonderVastra home" className="shrink-0"><Logo className="max-[380px]:[&_svg]:h-7 max-[380px]:[&>span:last-child]:text-[1.05rem]" /></Link>
          <nav aria-label="Categories" className={`hidden min-w-0 flex-1 items-center py-1 lg:flex ${sale ? "gap-2.5 xl:gap-4" : "gap-4 xl:gap-5"}`}>
            {menus(categories).map((m) => <MegaItem key={m.key} m={m} active={pathname === `/${m.key}`} className={navLink(pathname === `/${m.key}`)} />)}
            <Link href="/shop" className={navLink(pathname === "/shop")}>Shop all</Link>
            <Link href="/brands" className={navLink(pathname.startsWith("/brands"))}>Brands</Link>
            {sale
              ? <Link href="/sale" className="shrink-0 whitespace-nowrap bg-[#E3202A] px-2.5 py-1.5 text-[12px] font-bold tracking-[0.08em] text-white uppercase hover:bg-[#4A1420]" title={sale}>Sale</Link>
              : <Link href="/sale" className={`${navLink(pathname === "/sale")} text-madder`}>Sale</Link>}
          </nav>
          <div className="ml-auto hidden w-full max-w-xs md:block lg:hidden xl:block xl:max-w-[15rem] 2xl:max-w-[18rem]"><SearchBox /></div>
          <div className="ml-auto flex items-center md:ml-0 lg:ml-auto xl:ml-0">
            <button aria-label="Search" className="grid size-11 place-items-center md:hidden lg:grid xl:hidden" onClick={() => setSearchOpen((v) => !v)}><Search size={22} /></button>
            <Link href={loggedIn ? "/account" : "/login"} aria-label={loggedIn ? "My account" : "Log in"} className="hidden size-10 place-items-center md:grid"><User size={22} /></Link>
            <Link href={loggedIn ? "/account/wishlist" : "/login?next=/account/wishlist"} aria-label="Wishlist" className="hidden size-10 place-items-center md:grid"><Heart size={22} /></Link>
            <button aria-label={`Cart, ${count} items`} className="relative -mr-2 grid size-11 place-items-center" onClick={() => setDrawerOpen(true)}>
              <ShoppingBag size={22} />{badge}
            </button>
          </div>
        </div>
        {searchOpen && <div className="container-x pb-3 md:hidden lg:block xl:hidden"><SearchBox autoFocus onDone={() => setSearchOpen(false)} /></div>}
        {ribbon}
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMenu(false)} />
          <div className="slide-in absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white [animation-direction:normal]">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <Logo />
              <button ref={menuClose} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center" onClick={() => setMenu(false)}><X size={22} /></button>
            </div>
            <div className="border-b border-line p-3"><SearchBox onDone={() => setMenu(false)} /></div>
            <nav className="flex flex-col">
              {menus(categories).map((m) => <MobileSection key={m.key} m={m} />)}
              <Link className="flex items-center justify-between border-b border-line px-4 py-4 text-sm font-bold tracking-[0.06em] uppercase" href="/shop">Shop all<ChevronRight size={18} aria-hidden /></Link>
              <Link className="flex items-center justify-between border-b border-line px-4 py-4 text-sm font-bold tracking-[0.06em] uppercase" href="/brands">Shop by brand<ChevronRight size={18} aria-hidden /></Link>
              <Link className="flex items-center justify-between border-b border-line px-4 py-4 text-sm font-bold tracking-[0.06em] text-madder uppercase" href="/sale">{sale ? `${sale} sale` : "Sale & offers"}<ChevronRight size={18} aria-hidden /></Link>
              <div className="flex flex-col bg-sand-soft px-4 py-3 text-sm">
                <Link className="flex min-h-11 items-center" href="/family-pack">Family thermal pack</Link>
                <Link className="flex min-h-11 items-center" href="/guides">Size & buying guides</Link>
                <Link className="flex min-h-11 items-center" href="/track">Track your order</Link>
                <Link className="flex min-h-11 items-center" href={loggedIn ? "/account" : "/login"}>{loggedIn ? "My account" : "Log in"}</Link>
                <Link className="flex min-h-11 items-center" href="/info/contact">Contact us</Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

/** Thumb-friendly navigation for shoppers arriving from Instagram and WhatsApp on phones. */
export function MobileTabBar({ loggedIn }: { loggedIn: boolean }) {
  const { count, ready, setDrawerOpen } = useCart();
  const pathname = usePathname();
  // Product and checkout pages have their own sticky action bar.
  if (pathname.startsWith("/p/") || pathname.startsWith("/checkout")) return null;
  const item = "flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-bold tracking-[0.06em] uppercase text-ink-soft";
  const on = (p: string) => (pathname === p ? "text-ink" : "");
  return (
    <>
      {/* Room for the tab bar (and the iPhone home bar) under the footer, in the footer's colour. */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-wine md:hidden" aria-hidden />
      <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden no-print">
        <Link className={`${item} ${on("/")}`} href="/"><Home size={21} aria-hidden />Home</Link>
        <Link className={`${item} ${on("/shop")}`} href="/shop"><LayoutGrid size={21} aria-hidden />Shop</Link>
        <button className={`${item} relative`} onClick={() => setDrawerOpen(true)}>
          <span className="relative"><ShoppingBag size={21} aria-hidden />
            {ready && count > 0 && <span className="absolute -top-1.5 -right-2.5 grid min-w-4 place-items-center rounded-full bg-madder px-1 text-[11px] leading-4 text-white">{count}</span>}
          </span>Cart
        </button>
        <Link className={`${item} ${on("/account")}`} href={loggedIn ? "/account" : "/login"}><User size={21} aria-hidden />{loggedIn ? "Account" : "Log in"}</Link>
      </nav>
    </>
  );
}
