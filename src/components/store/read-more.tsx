"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A paragraph cut to two lines on phones, with "Read more"; in full on wider screens. */
export function ReadMore({ text, className = "" }: { text: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <p className={open ? "" : "line-clamp-2 sm:line-clamp-none"}>{text}</p>
      {!open && <button type="button" onClick={() => setOpen(true)} className="min-h-9 text-xs font-semibold text-ink underline underline-offset-2 sm:hidden">Read more</button>}
    </div>
  );
}

/** Scrolls each sideways chip row (marked data-current-into-view) so its current chip is in view on a phone. */
export function CurrentIntoView() {
  const path = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-current-into-view]").forEach((row) => {
      const cur = row.querySelector<HTMLElement>('[aria-current="page"]');
      if (cur && (cur.offsetLeft + cur.offsetWidth > row.scrollLeft + row.clientWidth || cur.offsetLeft < row.scrollLeft)) row.scrollLeft = cur.offsetLeft - 16;
    });
  }, [path]);
  return null;
}
