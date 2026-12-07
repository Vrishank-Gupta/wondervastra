"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** On long pages (lists of 50+ items), a way back up after scrolling a few screens. */
export function BackToTop() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 2400);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Product and checkout pages have their own bottom bar.
  if (!show || /^\/(p\/|checkout|cart)/.test(path)) return null;
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" data-testid="back-to-top"
      className="pop-in fixed bottom-20 left-4 z-20 grid size-11 place-items-center rounded-full border border-line bg-white text-ink shadow-md md:bottom-6 no-print">
      <ArrowUp size={18} aria-hidden />
    </button>
  );
}
