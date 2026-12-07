"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/utils";

/** Pages with their own buy / pay bar or a form to fill: the round button would sit on top of them. */
const QUIET = /^\/(p\/|cart|checkout|login|signup|track|account|order\/)/;

/**
 * The WhatsApp chat button. It stays out of the way: hidden where it would cover buttons or fields (product pages
 * offer WhatsApp in their seller line), and tucked away while the shopper scrolls down a list, back when they stop.
 */
export function WhatsAppFab({ number }: { number: string }) {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY, t: ReturnType<typeof setTimeout> | undefined;
    const on = () => {
      const y = window.scrollY;
      if (y > last + 4) setHidden(true); else if (y < last - 4) setHidden(false);
      last = y;
      clearTimeout(t); t = setTimeout(() => setHidden(false), 900);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); clearTimeout(t); };
  }, []);
  if (!number || QUIET.test(path)) return null;
  return (
    <a href={waLink(number, "Hi WonderVastra, I have a question.")} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" data-testid="whatsapp-fab"
      className={`fixed right-4 bottom-20 z-20 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-[transform,opacity] duration-300 md:bottom-6 no-print ${hidden ? "pointer-events-none translate-y-6 opacity-0" : ""}`}>
      <MessageCircle size={22} aria-hidden />
    </a>
  );
}
