import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { site, tel } from "@/data/site";

export const metadata: Metadata = { title: "Hallmarking, exchange and delivery", description: "How L.S Gems & Jewellers hallmarks, prices, delivers and exchanges its 22K gold jewellery, and how it handles your information.", alternates: { canonical: "/policies" } };

const sections: { id: string; title: string; body: string[]; steps?: string[] }[] = [
  { id: "hallmarking", title: "Hallmarking", body: ["Gold jewellery from the house is hallmarked under Bureau of Indian Standards rules. Look for three marks: the BIS triangle, the purity (22K916 for 22 karat, 18K750 for 18 karat), and a six-digit HUID code unique to the piece.", "You can check the code yourself:"], steps: ["Install the BIS Care app from the Play Store or App Store.", "Choose Verify HUID.", "Enter the six characters from your jewellery or invoice.", "The app shows the registered jeweller, hallmarking centre, article type and purity."] },
  { id: "terms", title: "Pricing and invoices", body: ["Prices follow the daily gold rate shown in the showroom. Your GST invoice separates gross weight from net gold weight, so pearls, enamel and stone settings are deducted before the gold is priced. Making charges are listed on their own, per gram or per piece.", "If a government-approved assaying centre finds a piece to be of lower purity than its stamp, we refund it in full, with compensation."] },
  { id: "exchange", title: "Lifetime exchange and buyback", body: ["Exchange a piece at any time for the full value of its net gold weight, at the market rate on the day you return it. Purity is read by X-ray fluorescence in front of you, with no deduction for melting loss.", "We buy back undamaged hallmarked gold bought from us, at the prevailing market value, with its original tax invoice. We also accept gold bought from other jewellers for exchange.", "Ultrasonic cleaning and inspection are complimentary for life."] },
  { id: "delivery", title: "Delivery", body: ["We deliver across India through secure logistics partners, in sealed and serialised parcels. Every parcel is insured in full, at our cost, until it reaches you.", "Please have the OTP and a valid government photo ID ready when it arrives."] },
  { id: "bespoke", title: "Made to order", body: ["Custom pieces begin with a 30 percent deposit. You approve painted illustrations and 3D renders before casting starts.", "Once casting is authorised, personalised pieces cannot be refunded. They remain eligible for lifetime exchange."] },
  { id: "privacy", title: "Privacy", body: ["This website does not store what you type into the contact form. It prepares a WhatsApp message on your device, and you choose whether to send it.", "When you buy from us, we keep your contact, billing and delivery details, and your PAN where the law requires it for high-value purchases. We share them only with the partners needed to hallmark, invoice and deliver your order. We never sell or rent them."] },
];

export default function Page() {
  return (
    <>
      <PageHead lines={["The fine print,", "made clear."]} />
      <div className="wrap grid gap-x-10 gap-y-14 pb-32 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-3"><ul className="space-y-2 lg:sticky lg:top-32">{sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="link-quiet inline-block py-1">{s.title}</a></li>)}</ul></nav>
        <div className="lg:col-span-7 lg:col-start-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-espresso/15 py-10 first:border-0 first:pt-0">
              <h2 className="title">{s.title}</h2>
              <div className="mt-6 max-w-[40rem] space-y-4">{s.body.map((b) => <p key={b}>{b}</p>)}{s.steps && <ol className="list-decimal space-y-2 pl-5 marker:text-gold-ink">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>}</div>
            </section>
          ))}
          <p className="border-t border-espresso/15 pt-8">Questions? Call the retail desk on <a href={tel(site.desks[0].number)} className="link">{site.desks[0].number}</a>.</p>
        </div>
      </div>
    </>
  );
}
