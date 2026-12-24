import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Lines, Rise, Unveil } from "@/components/motion";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";
import { site, tel } from "@/data/site";
import { generalMessage, whatsapp } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Contact and showroom", description: "Visit L.S Gems & Jewellers opposite Nagar Nigam, Churi Bazar, Ajmer, or speak with the retail desk on WhatsApp or by phone.", alternates: { canonical: "/contact" } };

export default function Page() {
  return (
    <>
      <PageHead lines={["Come and see", "it in the hand."]}><p>Gold is best judged by weight and light. Visit us in Churi Bazar, or write to us from wherever you are.</p></PageHead>
      <div className="wrap grid gap-x-[clamp(3rem,8vw,9rem)] gap-y-20 pb-32 lg:grid-cols-[1.25fr_1fr]">
        <ContactForm />
        <div className="space-y-12 lg:row-span-2">
          <Rise>
            <h2 className="subtitle">The showroom</h2>
            <address className="mt-3 not-italic">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-3">{site.hours.map((h) => <span key={h} className="block">{h}</span>)}</p>
            <a href={site.maps} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block text-burgundy">Get directions</a>
          </Rise>
          {site.desks.map((d) => (
            <Rise key={d.number} className="border-t border-espresso/15 pt-6">
              <h2 className="subtitle">{d.desk}, {d.person}</h2><p className="mt-1">{d.note}</p>
              <p className="mt-3 flex flex-wrap gap-x-7 gap-y-2"><a href={tel(d.number)} className="link">{d.number}</a>{d.desk === "Retail" && <a href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a>}</p>
            </Rise>
          ))}
        </div>
      </div>
      <section className="on-dark relative overflow-hidden bg-espresso">
        <div className="grid md:grid-cols-2">
          <Unveil className="relative aspect-[4/5] md:aspect-auto md:min-h-[44rem]"><Photo picture={editorial.brideGolden} sizes="(min-width:48rem) 50vw, 100vw" /></Unveil>
          <div className="flex flex-col justify-center px-[var(--gutter)] py-20 lg:px-[8vw]">
            <Lines className="title" lines={["Planning a", "wedding?"]} />
            <Rise delay={0.15}><p className="lede mt-7 max-w-md text-ivory/85">Bring the outfit, or a photograph of it. We can match necklines and colours, and design a bridal set to order.</p><a href={whatsapp("Hello L.S Gems & Jewellers, I would like to arrange a bridal consultation.")} target="_blank" rel="noopener noreferrer" className="btn mt-9">Arrange a consultation</a></Rise>
          </div>
        </div>
      </section>
    </>
  );
}
