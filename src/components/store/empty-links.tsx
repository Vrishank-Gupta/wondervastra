import Link from "next/link";

/** Somewhere to go from an empty cart or an empty search: the three groups and the family pack. */
export function EmptyLinks({ onPick }: { onPick?: () => void }) {
  const links = [["Men", "/men"], ["Women", "/women"], ["Kids", "/kids"], ["Family thermal pack", "/family-pack"]];
  return (
    <nav aria-label="Start shopping" className="mt-2 flex flex-wrap justify-center gap-2" data-testid="empty-links">
      {links.map(([label, href]) => (
        <Link key={href} href={href} onClick={onPick} className="inline-flex min-h-11 items-center border border-ink px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase hover:bg-ink hover:text-white">{label}</Link>
      ))}
    </nav>
  );
}
