import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lines, Parallax, Rise, Unveil } from "@/components/motion";
import { Catalogue } from "@/components/product/Catalogue";
import { Photo } from "@/components/ui/Photo";
import { collections, goldJewellery } from "@/data/collections";
import { products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };
const all = [...collections, goldJewellery];
export const dynamicParams = false;
export const generateStaticParams = () => all.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = all.find((x) => x.slug === slug);
  return c ? { title: `${c.name} in 22K gold`, description: c.intro, alternates: { canonical: `/collections/${c.slug}` }, openGraph: { title: c.name, description: c.intro, images: [c.image.src] } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  const list = "includes" in c ? products.filter((p) => p.collections.some((s) => (c.includes as string[]).includes(s))) : products.filter((p) => p.collections.includes(c.slug));
  const next = collections[(collections.findIndex((x) => x.slug === slug) + 1) % collections.length];
  return (
    <>
      <header className="on-dark relative overflow-hidden bg-espresso">
        <div className="wrap grid items-center gap-x-10 pt-28 pb-14 md:min-h-[46rem] md:grid-cols-12 md:pt-24 md:pb-0">
          <div className="relative z-10 md:col-span-6">
            <p lang="hi" className="mb-4 font-deva text-3xl text-gold">{c.hindi}</p>
            <Lines as="h1" className="display" lines={[c.name]} />
            <Rise delay={0.2}><p className="lede mt-7 max-w-[30rem] text-ivory/85">{c.intro}</p></Rise>
          </div>
          <Unveil className="max-md:mt-10 md:col-span-6 md:self-stretch"><Parallax className="h-full min-h-[24rem] md:min-h-[46rem]" amount={5}><Photo picture={c.image} sizes="(min-width:48rem) 50vw, 100vw" eager /></Parallax></Unveil>
        </div>
      </header>
      <div className="pt-12 lg:pt-20"><Catalogue products={list} filterable={"includes" in c} /></div>
      <Link href={`/collections/${next.slug}`} className="on-dark group block bg-burgundy">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 py-16 lg:py-24"><span className="text-ivory/80">Next collection</span><span className="display transition-transform duration-1000 ease-silk group-hover:-translate-x-4">{next.name}</span></div>
      </Link>
    </>
  );
}
