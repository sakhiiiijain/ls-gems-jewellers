"use client";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bride = useTransform(p, [0, 1], ["0%", still ? "0%" : "9%"]);
  const arch = useTransform(p, [0, 1], ["0%", still ? "0%" : "22%"]);
  const copy = useTransform(p, [0, 1], ["0%", still ? "0%" : "-22%"]);
  return (
    <section ref={ref} aria-label="Introduction" className="on-dark relative h-[100svh] max-h-[72rem] min-h-[40rem] overflow-hidden bg-espresso">
      <m.div style={{ y: arch }} aria-hidden className="absolute inset-y-0 left-0 hidden w-[62%] opacity-40 [mask-image:linear-gradient(to_right,#000_35%,transparent)] [filter:sepia(.45)_brightness(.62)_contrast(1.1)] md:block">
        <Photo picture={{ ...editorial.corridor, alt: "" }} sizes="62vw" />
      </m.div>
      <m.div style={{ y: bride }} className="absolute inset-x-0 top-0 h-[78%] [mask-image:linear-gradient(to_bottom,#000_62%,transparent)] md:inset-y-0 md:left-auto md:h-full md:w-[64%] md:[mask-image:linear-gradient(to_right,transparent,#000_34%)] xl:w-[60%]">
        <div className="absolute inset-0 [animation:hero-settle_2.6s_var(--ease-silk)_both]">
          <Photo picture={editorial.hero} sizes="(min-width:48rem) 64vw, 100vw" eager className="max-md:object-top" />
        </div>
        <div aria-hidden className="hero-glint absolute inset-0" />
      </m.div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-espresso from-30% to-transparent md:h-1/3 md:from-0%" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-espresso/80 to-transparent" />
      <m.div style={{ y: copy }} className="wrap absolute inset-x-0 bottom-0 pb-10 md:pb-[clamp(3rem,9vh,7rem)]">
        <h1 className="display max-w-[11ch]">
          {["Jewels That", "Become Your", "Legacy."].map((l, i) => (
            <span key={l} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]"><span className="hero-line block" style={{ "--i": i } as React.CSSProperties}>{l} </span></span>
          ))}
        </h1>
        <div className="hero-late mt-6 max-w-[31rem] md:mt-8">
          <p className="lede text-ivory/90">An enduring expression of artistry, heritage and timeless beauty. Crafted in gold, treasured for generations.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-9">
            <Link href="/collections" className="btn btn-ivory">Discover the Collection</Link>
            <Link href="/heritage" className="link">Explore Our Heritage</Link>
          </div>
        </div>
      </m.div>
    </section>
  );
}
