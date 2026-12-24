import Link from "next/link";
import { Lines, Parallax, Rise, Unveil } from "@/components/motion";
import { Photo } from "@/components/ui/Photo";
import { collections } from "@/data/collections";

/** Column spans and offsets give the nine plates an editorial, uneven rhythm. */
const plate = [
  "col-span-2 lg:col-span-7 [--r:4/5] lg:[--r:7/8]",
  "lg:col-span-5 [--r:4/5] lg:mt-56",
  "lg:col-span-4 [--r:4/5]",
  "lg:col-span-4 [--r:4/5] lg:mt-28",
  "lg:col-span-4 [--r:4/5]",
  "lg:col-span-5 [--r:4/5] lg:mt-20",
  "lg:col-span-7 [--r:4/5] lg:[--r:7/6.6]",
  "lg:col-span-6 [--r:4/5] lg:[--r:1/1]",
  "lg:col-span-6 [--r:4/5] lg:[--r:1/1] lg:mt-28",
];

export function CollectionPlates() {
  return (
    <section className="on-dark section bg-espresso">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pb-14 lg:pb-20">
          <Lines className="title" lines={["Nine collections,", "one house."]} />
          <Rise><Link href="/collections" className="link">View every creation</Link></Rise>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
          {collections.map((c, i) => (
            <li key={c.slug} className={plate[i]}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <Unveil delay={(i % 3) * 0.08}>
                  <div className="relative overflow-hidden">
                    <Parallax className="[aspect-ratio:var(--r)]" amount={i === 0 || i === 6 ? 6 : 0}>
                      <Photo picture={c.image} sizes={i === 0 || i === 6 ? `(min-width:64rem) 58vw, ${i ? 50 : 100}vw` : "(min-width:64rem) 42vw, 50vw"} className="transition-transform duration-[1.6s] ease-silk group-hover:scale-[1.05]" />
                    </Parallax>
                    <span aria-hidden className="absolute inset-3 border border-gold opacity-0 transition-[opacity,inset] duration-700 ease-silk group-hover:inset-5 group-hover:opacity-100" />
                  </div>
                </Unveil>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-5">
                  <h3 className="text-[1.45rem] leading-tight sm:text-[2rem]">{c.name}</h3>
                  <span lang="hi" className="font-deva text-gold sm:text-xl">{c.hindi}</span>
                </div>
                <p className="mt-1.5 text-ivory/75 max-sm:hidden">{c.line}</p>
                <span className="mt-3 inline-block text-gold"><span className="link">Discover<span className="max-sm:sr-only"> collection</span></span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
