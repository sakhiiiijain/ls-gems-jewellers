import type { Metadata } from "next";
import Link from "next/link";
import { ArchClip } from "@/components/home/Heritage";
import { GoldLine, Lines, Parallax, ReadingText, Rise, Unveil } from "@/components/motion";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";
import { site, tel } from "@/data/site";

export const metadata: Metadata = { title: "Our Heritage", description: "The story of L.S Gems & Jewellers: a family house founded in Ajmer in 1986 by Shri Subhash Soni, now led by his sons.", alternates: { canonical: "/heritage" } };

export default function Page() {
  return (
    <>
      <ArchClip />
      <PageHead lines={["Your trust is", "our heritage."]} hindi="विश्वास की अनमोल पहचान"><p>A family house in the bazaar of Ajmer, founded in {site.since} and now in the care of its next generations.</p></PageHead>
      <Unveil><Parallax className="h-[62vh] min-h-[24rem] lg:h-[88vh]" amount={8}><Photo picture={editorial.haveli} sizes="100vw" eager /></Parallax></Unveil>
      <section className="wrap section grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <Lines className="title" lines={["A house built", "on one promise"]} />
          <Rise className="lede mt-9 max-w-[36rem] space-y-6">
            <p>In {site.since}, Shri Subhash Soni set out to build a jewellery house on perseverance, dedication and uncompromising honesty. He began with plain foundations: pure gold and silver, well made, and a fair word to every customer.</p>
            <p>His two sons, Shri Pawan Soni and Shri Punit Soni, took up that work. Drawing on their father’s judgement and their family’s values, they brought contemporary design to the house and grew it across both wholesale and retail.</p>
            <p>The pledge has not changed: quality, transparency, honesty, and trust that lasts.</p>
          </Rise>
        </div>
        <Unveil className="lg:col-span-5 lg:col-start-8 lg:mt-24"><div className="[clip-path:url(#arch)]"><Parallax className="aspect-[4/5]" amount={6}><Photo picture={editorial.leafwork} sizes="(min-width:64rem) 40vw, 100vw" /></Parallax></div></Unveil>
      </section>
      <section className="on-dark section bg-burgundy"><div className="wrap"><ReadingText className="max-w-[28ch] font-serif text-[clamp(1.9rem,4.4vw,4.2rem)] leading-[1.12] tracking-[-0.015em]" text="A living symbol of three generations of values, decades of dedication, family unity, and unbroken trust." /></div></section>
      <section className="wrap section">
        <Lines className="title max-w-[14ch]" lines={["The people", "you will meet"]} />
        <ul className="mt-14">
          {[site.desks[2], site.desks[0], site.desks[1]].map((d) => (
            <li key={d.number}><GoldLine /><Rise className="grid items-baseline gap-x-10 gap-y-2 py-8 md:grid-cols-[1.2fr_1.4fr_auto]"><h3 className="subtitle">{d.person}</h3><p>{d.note}</p><a href={tel(d.number)} className="link justify-self-start whitespace-nowrap">{d.number}</a></Rise></li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"><Link href="/contact" className="btn btn-solid">Visit the showroom</Link><Link href="/collections" className="link">See the collections</Link></div>
      </section>
    </>
  );
}
