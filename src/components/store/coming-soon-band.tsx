import Link from "next/link";
import { Bell, Users } from "lucide-react";

/**
 * A range that's launching next and has no listings yet (category ticked "Show as Coming soon" in admin):
 * a band on the home page, and the body of its own category page. The way to hear first is the store's
 * WhatsApp group when there is one, otherwise the ranges on sale today.
 */
export function ComingSoonBand({ categories, whatsappGroupUrl, page = false }: {
  categories: { name: string; slug: string; tagline: string | null }[];
  whatsappGroupUrl: string;
  /** On the category's own page: no link back to itself. */
  page?: boolean;
}) {
  if (!categories.length) return null;
  const names = categories.map((c) => c.name).join(", ").replace(/, ([^,]*)$/, " and $1");
  return (
    <section aria-label="Coming soon" className={page ? "container-x py-8" : "container-x pt-12 sm:pt-16"}>
      <div className="relative overflow-hidden bg-wine p-7 text-white sm:p-10">
        <span aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-madder/40 blur-2xl" />
        <p className="relative inline-flex items-center gap-2 bg-gold-light px-2.5 py-1 text-[11px] font-extrabold tracking-[0.14em] text-wine uppercase"><Bell size={13} aria-hidden /> Coming soon</p>
        <h2 className="relative mt-3 text-5xl sm:text-7xl">{names}</h2>
        <p className="relative mt-2 max-w-xl text-white/80">
          {categories.length === 1 && categories[0].tagline ? `${categories[0].tagline}. ` : ""}
          The same original brands, below MRP, with free delivery across Delhi NCR. Launching soon.
        </p>
        <div className="relative mt-5 flex flex-wrap gap-2">
          {whatsappGroupUrl
            ? <a href={whatsappGroupUrl} target="_blank" rel="noreferrer" className="btn border-[#25D366] bg-[#25D366] text-ink hover:bg-white"><Users size={16} aria-hidden /> Get notified on WhatsApp</a>
            : null}
          {page
            ? <Link href="/shop" className="btn border-white/50 text-white hover:bg-white hover:text-ink">Shop what&apos;s live</Link>
            : categories.map((c) => <Link key={c.slug} href={`/c/${c.slug}`} className="btn border-white/50 text-white hover:bg-white hover:text-ink">See {c.name.toLowerCase()}</Link>)}
        </div>
      </div>
    </section>
  );
}
