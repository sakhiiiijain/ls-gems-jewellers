"use client";
import Link from "next/link";
import { Lines, Rise } from "@/components/motion";
import { ProductCard } from "@/components/product/ProductCard";
import { useQuickView } from "@/components/product/QuickView";
import type { Product } from "@/data/types";

export function Featured({ products, total }: { products: Product[]; total: number }) {
  const { open, view } = useQuickView();
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid items-end gap-6 pb-12 lg:grid-cols-12 lg:pb-16">
          <Lines className="title lg:col-span-7" lines={["Featured creations"]} />
          <Rise className="lg:col-span-4 lg:col-start-9"><p>Eight pieces from the showroom in Churi Bazar. Each is hallmarked 22K gold, and priced on request against the day’s gold rate.</p></Rise>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-20">
          {products.map((p, i) => <li key={p.slug}><Rise delay={(i % 4) * 0.08} className="h-full"><ProductCard product={p} onQuickView={open} /></Rise></li>)}
        </ul>
        <div className="mt-16 text-center"><Link href="/collections" className="btn">See all {total} creations</Link></div>
      </div>
      {view}
    </section>
  );
}
