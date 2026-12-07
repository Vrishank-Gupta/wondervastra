"use client";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Snowfall } from "./snowfall";

export type Slide = { key: string; eyebrow: string; title: string; text: string; cta: string; href: string; wide: string; tall: string; alt: string };

/** Swipeable banner slideshow. Advances every 6s, pauses on hover/touch and for reduced motion. */
export function HeroCarousel({ slides, winter = false }: { slides: Slide[]; winter?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go((active + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [active, paused, slides.length]);

  return (
    <section aria-roledescription="carousel" aria-label="Featured" className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      {winter && <Snowfall />}
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto scrollbar-none">
        {slides.map((s, i) => (
          <div key={s.key} className="relative w-full shrink-0 snap-start" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            <Link href={s.href} className="relative block aspect-[4/5] max-h-[74svh] w-full overflow-hidden md:aspect-auto md:h-[min(64vh,600px)] md:max-h-none">
              <HeroPicture tall={s.tall} wide={s.wide} alt={s.alt} priority={i === 0} />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/35" />
              {/* The words line up with the logo and menu (same page width), and stay clear of the product photos on the right. */}
              <div className="absolute inset-x-0 top-0 p-2 text-white sm:p-6 md:inset-y-0 md:flex md:items-center md:p-0">
                <div className="container-x">
                  <div className="md:max-w-[min(36vw,30rem)]">
                    <p className="eyebrow text-white/80">{s.eyebrow}</p>
                    <h2 className="mt-2 text-[3.4rem] leading-[0.9] sm:text-7xl md:text-6xl xl:text-[5.5rem]">{s.title}</h2>
                    <p className="mt-3 max-w-sm text-[15px] text-white/85 sm:text-base">{s.text}</p>
                    <span className="btn mt-5 w-fit bg-white text-ink">{s.cta}</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        // Phones: the dots sit at the right just above the product photos (clear of the words and the photos).
        <div className="absolute inset-x-0 bottom-2 z-[2] flex justify-center gap-1 max-md:top-[calc(51.5%-2.75rem)] max-md:bottom-auto max-md:justify-end max-md:pr-2">
          {slides.map((s, i) => (
            <button key={s.key} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === active} onClick={() => go(i)} className="group grid h-11 place-items-center px-1.5"><span className={`block h-1 transition-all ${i === active ? "w-8 bg-white" : "w-4 bg-white/45 group-hover:bg-white/80"}`} /></button>
          ))}
        </div>
      )}
    </section>
  );
}

/** Art direction: phones get the tall crop, wider screens the wide one, and each device downloads only its own. */
function HeroPicture({ tall, wide, alt, priority }: { tall: string; wide: string; alt: string; priority: boolean }) {
  const common = { alt, fill: true, sizes: "100vw", priority };
  const { props: { srcSet: wideSet } } = getImageProps({ ...common, src: wide });
  const { props: { srcSet: tallSet, ...img } } = getImageProps({ ...common, src: tall });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={wideSet} />
      <source media="(max-width: 767px)" srcSet={tallSet} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      {/* Anchored at the top: on very wide screens the crop takes the bottom, not people's heads. */}
      <img {...img} className="object-cover object-top" />
    </picture>
  );
}
