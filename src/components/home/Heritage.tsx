import Link from "next/link";
import { GoldLine, Lines, Parallax, ReadingText, Rise, Unveil } from "@/components/motion";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";

/** Scalloped Rajput arch, in the unit square so it scales with the picture. */
export function ArchClip() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <clipPath id="arch" clipPathUnits="objectBoundingBox">
        <path d="M0 1V.36C.02 .33 .06 .33 .075 .3C.07 .26 .11 .245 .14 .235C.14 .195 .19 .175 .225 .17C.235 .13 .295 .115 .335 .115C.355 .075 .43 .06 .5 0C.57 .06 .645 .075 .665 .115C.705 .115 .765 .13 .775 .17C.81 .175 .86 .195 .86 .235C.89 .245 .93 .26 .925 .3C.94 .33 .98 .33 1 .36V1Z" />
      </clipPath>
    </svg>
  );
}

export function Heritage() {
  return (
    <section className="section relative overflow-hidden">
      <ArchClip />
      <div className="wrap grid items-start gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="relative lg:col-span-6">
          <Unveil>
            <div className="[clip-path:url(#arch)]">
              <Parallax className="aspect-[4/5]" amount={7}><Photo picture={editorial.corridor} sizes="(min-width:64rem) 48vw, 100vw" /></Parallax>
            </div>
          </Unveil>
          <Unveil from="right" delay={0.25} className="absolute -right-4 -bottom-10 w-[44%] sm:right-0 lg:-right-[16%] lg:-bottom-24">
            <Parallax className="aspect-[3/4] outline-8 outline-ivory" amount={5}><Photo picture={editorial.setting} sizes="(min-width:64rem) 22vw, 44vw" /></Parallax>
          </Unveil>
        </div>
        <div className="pt-6 lg:col-span-5 lg:col-start-8 lg:pt-[12vh]">
          <Lines className="title" lines={["An Art Passed", "Through Generations."]} />
          <GoldLine className="mt-9 w-28" />
          <Rise className="mt-9 max-w-[34rem]">
            <p className="lede">Shri Subhash Soni opened this house in Ajmer in 1986, on the belief that honest gold and patient work would speak for themselves. His sons, Shri Pawan and Shri Punit Soni, carry it forward today.</p>
            <Link href="/heritage" className="link mt-8 inline-block">Read our story</Link>
          </Rise>
        </div>
      </div>
      <div className="wrap mt-36 lg:mt-56">
        <ReadingText className="max-w-[24ch] font-serif text-[clamp(1.9rem,4.4vw,4.2rem)] leading-[1.12] tracking-[-0.015em] md:max-w-[26ch]" text="Jewellery is not crafted from gold and silver alone. It holds deep human emotion, cherished family bonds, and memories kept for a lifetime." />
      </div>
    </section>
  );
}
