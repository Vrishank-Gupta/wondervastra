"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A thin bar at the top the moment a shopper taps a link to another page, until that page arrives. Pages are
 * built fresh on the server (prices and stock), which can take a moment on a phone; without a sign of it the
 * tap felt like it hadn't worked. (A loading screen would do this too, but it makes missing pages answer
 * "200" instead of "404", which search engines and Google Shopping need.)
 */
export function NavProgress() {
  const pathname = usePathname();
  const search = useSearchParams();
  const [going, setGoing] = useState(false);
  // The new page is here: hide the bar.
  const at = `${pathname}?${search.toString()}`;
  useEffect(() => { setGoing(false); }, [at]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const to = new URL(a.href, location.href);
      if (to.origin !== location.origin) return;
      // Same page (or just a #section on it): nothing to wait for.
      if (to.pathname === location.pathname && to.search === location.search) return;
      setGoing(true);
    };
    // Capture: Next.js links handle the tap themselves (and stop the browser's own navigation) before it bubbles.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  // Never stuck: a link that didn't lead anywhere (or went back) clears it.
  useEffect(() => {
    if (!going) return;
    const t = setTimeout(() => setGoing(false), 15_000);
    const back = () => setGoing(false);
    addEventListener("popstate", back);
    return () => { clearTimeout(t); removeEventListener("popstate", back); };
  }, [going]);
  if (!going) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1 overflow-hidden bg-madder/20 no-print" role="status" aria-label="Opening page" data-testid="nav-loading">
      <div className="h-full w-1/3 animate-[navload_1s_ease-in-out_infinite] bg-madder" />
    </div>
  );
}
