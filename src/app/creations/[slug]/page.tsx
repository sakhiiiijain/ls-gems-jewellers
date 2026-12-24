import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lines, Rise } from "@/components/motion";
import { Facts } from "@/components/product/Facts";
import { Gallery } from "@/components/product/Gallery";
import { RelatedPieces } from "@/components/product/RelatedPieces";
import { products } from "@/data/products";
import { site, tel } from "@/data/site";
import { collectionName, findProduct, related } from "@/lib/catalogue";
import { pieceMessage, whatsapp } from "@/lib/enquiry";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProduct((await params).slug);
  return p ? { title: p.name, description: p.description.slice(0, 158), alternates: { canonical: `/creations/${p.slug}` }, openGraph: { title: p.name, description: p.description, images: [p.images[0].src] } } : {};
}

export default async function Page({ params }: Props) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  const home = p.collections[0];
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, sku: p.reference, material: p.purity,
    image: p.images.map((i) => site.url + i.src), category: collectionName(home), brand: { "@type": "Brand", name: site.name },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="wrap pt-28 pb-24 lg:pt-36">
        <nav aria-label="Breadcrumb" className="pb-6 text-charcoal/75">
          <ol className="flex flex-wrap gap-x-2">
            <li><Link href="/collections" className="link-quiet">Collections</Link> /</li>
            <li><Link href={`/collections/${home}`} className="link-quiet">{collectionName(home)}</Link></li>
          </ol>
        </nav>
        <div className="grid gap-x-[clamp(2.5rem,6vw,7rem)] gap-y-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0"><Gallery images={p.images} slug={p.slug} /></div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h1 className="text-[clamp(2.1rem,3.3vw,3.3rem)] leading-[1.05] tracking-[-0.012em]">{p.name}</h1>
            <p className="lede mt-6">{p.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={whatsapp(pieceMessage(p))} target="_blank" rel="noopener noreferrer" className="btn btn-solid max-sm:w-full">Inquire on WhatsApp</a>
              <a href={tel(site.desks[0].number)} className="link">Call {site.desks[0].number}</a>
            </div>
            <div className="mt-10"><Facts product={p} /></div>
            <p className="mt-8 text-charcoal/80">The price follows the day’s gold rate, with making charges itemised. You can see this piece at our showroom in Churi Bazar. <Link href="/policies#hallmarking" className="link">How hallmarking works</Link></p>
          </div>
        </div>
      </div>
      <section className="wrap border-t border-espresso/15 pt-20 pb-32">
        <div className="flex flex-wrap items-end justify-between gap-5 pb-10"><Lines className="title" lines={["Related creations"]} /><Rise><Link href={`/collections/${home}`} className="link">All {collectionName(home)}</Link></Rise></div>
        <RelatedPieces products={related(p)} />
      </section>
    </>
  );
}
