"use client";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Lines, Rise } from "@/components/motion";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";

/** A narrow window that opens to the full width of the page as you arrive. */
export function Campaign() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const clipPath = useTransform(p, [0.15, 1], ["inset(12% 26% 0% 26%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(p, [0, 1], [1.18, 1]);
  return (
    <section className="on-dark relative bg-ivory pt-[clamp(5rem,11vw,11rem)]">
      <div ref={ref} className="relative h-[100svh] min-h-[42rem] overflow-hidden">
        <m.div className="absolute inset-0 bg-espresso" style={still ? undefined : { clipPath }}>
          <m.div className="absolute inset-0" style={still ? undefined : { scale }}><Photo picture={{ ...editorial.kundanMacro, focus: "50% 50%" }} sizes="100vw" /></m.div>
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/35 to-espresso/10" />
        </m.div>
        <div className="wrap absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pb-14 lg:pb-20">
          <Lines className="display" lines={["Beyond Ornament.", "A Legacy."]} />
          <Rise delay={0.25} className="max-w-sm"><p className="lede text-ivory/90">What is fastened at the neck on one morning is unwrapped again by a daughter, and then by hers.</p><Link href="/collections/bridal" className="btn mt-7">Explore the bridal collection</Link></Rise>
        </div>
      </div>
      <div className="relative -mt-0.5 grid bg-espresso md:grid-cols-12 md:gap-8 md:px-[var(--gutter)] md:pt-24 md:pb-32">
        <Rise className="relative aspect-[4/5] md:col-span-5"><Photo picture={editorial.brideEmerald} sizes="(min-width:48rem) 42vw, 100vw" /></Rise>
        <Rise delay={0.1} className="relative aspect-[3/2] md:col-span-7 md:mt-48 md:aspect-auto"><Photo picture={editorial.mehndi} sizes="(min-width:48rem) 58vw, 100vw" /></Rise>
      </div>
    </section>
  );
}
