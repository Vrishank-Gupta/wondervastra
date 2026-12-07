import Image from "next/image";
import Link from "next/link";

type Brand = { name: string; slug: string; logo: string | null; tagline?: string | null; isHouse?: boolean; productCount?: number };

/** A brand's uploaded logo, or a clean typeset wordmark until one is added. */
export function BrandMark({ brand, className = "" }: { brand: Brand; className?: string }) {
  if (brand.logo) return <span className={`relative block ${className}`}><Image src={brand.logo} alt={brand.name} fill sizes="200px" loading="eager" className="object-contain" /></span>;
  return <span className={`font-display grid place-items-center text-center leading-[0.95] uppercase ${className}`}>{brand.name}</span>;
}

export function BrandTile({ brand, photo }: { brand: Brand; /** A product photo from the brand: shows the brand as a picture tile. */ photo?: string | null }) {
  if (photo) return (
    <Link href={`/brands/${brand.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-sand-soft">
      <Image src={photo} alt="" fill sizes="(max-width:640px) 45vw, 20vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      {brand.isHouse && <span className="absolute top-2 left-2 bg-madder px-1.5 py-0.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase">Our label</span>}
      <span className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
        {brand.logo
          ? <span className="relative block h-8 w-24 rounded-sm bg-white p-1"><Image src={brand.logo} alt={brand.name} fill sizes="96px" loading="eager" className="object-contain p-1" /></span>
          : <span className="font-display block text-2xl leading-none uppercase sm:text-3xl">{brand.name}</span>}
        {brand.productCount != null && <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-white/85">{brand.productCount} {brand.productCount === 1 ? "style" : "styles"} <span aria-hidden>→</span></span>}
      </span>
    </Link>
  );
  return (
    <Link href={`/brands/${brand.slug}`} className="group flex flex-col">
      <span className={`relative grid aspect-[3/2] place-items-center border p-4 transition-colors ${brand.isHouse ? "border-ink bg-ink text-white group-hover:bg-madder group-hover:border-madder" : "border-line bg-white group-hover:border-ink"}`}>
        <BrandMark brand={brand} className="h-full w-full text-[clamp(1.1rem,3.6vw,1.7rem)]" />
        {brand.isHouse && <span className="absolute top-1.5 left-1.5 bg-madder px-1.5 py-0.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase group-hover:bg-white group-hover:text-madder">Our label</span>}
      </span>
      {brand.productCount != null && <span className="mt-1.5 text-center text-[11px] font-semibold text-ink-soft">{brand.productCount} {brand.productCount === 1 ? "style" : "styles"}</span>}
    </Link>
  );
}
