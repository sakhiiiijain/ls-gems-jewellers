import Image from "next/image";
import Link from "next/link";
import { GoldLine } from "@/components/motion";
import { InstagramIcon } from "@/components/ui/Instagram";
import { collections } from "@/data/collections";
import { site, tel } from "@/data/site";
import { generalMessage, whatsapp } from "@/lib/enquiry";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-espresso">
      <div className="wrap pt-20 pb-8 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-12">
          <div className="max-w-md">
            <Image src="/images/logo-mark.png" alt="" width={249} height={338} className="h-24 w-auto" />
            <p className="mt-6 font-serif text-[2.6rem] leading-none tracking-[-0.015em] text-gold">{site.name}</p>
            <p className="mt-6 text-ivory/80">{site.story}</p>
          </div>
          <nav aria-label="Collections">
            <h2 className="mb-5 text-2xl">Collections</h2>
            <ul className="space-y-2.5 text-ivory/80">
              {collections.map((c) => <li key={c.slug}><Link className="link-quiet hover:text-ivory" href={`/collections/${c.slug}`}>{c.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="The house">
            <h2 className="mb-5 text-2xl">The house</h2>
            <ul className="space-y-2.5 text-ivory/80">
              {[["/heritage", "Our Heritage"], ["/collections/gold-jewellery", "Gold Jewellery"], ["/contact", "Contact"], ["/policies#delivery", "Delivery"], ["/policies#hallmarking", "Hallmarking"], ["/policies#exchange", "Lifetime exchange"], ["/policies#terms", "Terms"], ["/policies#privacy", "Privacy"]].map(([href, label]) => (
                <li key={href}><Link className="link-quiet hover:text-ivory" href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-5 text-2xl">Visit and speak with us</h2>
            <address className="space-y-3 text-ivory/80 not-italic">
              <p>{site.name}<br />{site.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
              {site.desks.slice(0, 2).map((d) => <p key={d.number}>{d.desk}<br /><a className="link-quiet text-ivory" href={tel(d.number)}>{d.number}</a></p>)}
              <p>{site.hours.map((h) => <span key={h} className="block">{h}</span>)}</p>
              <p><a className="link-quiet" href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></p>
              <p><a className="link-quiet inline-flex items-center gap-2" href={site.instagram.url} target="_blank" rel="noopener noreferrer"><InstagramIcon size={18} />@{site.instagram.handle}</a></p>
            </address>
          </div>
        </div>
        <GoldLine className="mt-16 opacity-60" />
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 pt-6 text-[0.95rem] text-ivory/65">
          <p>© {new Date().getFullYear()} {site.name}, Ajmer</p>
          <p>Some campaign and craft photographs are illustrative. Pieces in the collections are shown as made.</p>
        </div>
      </div>
    </footer>
  );
}
