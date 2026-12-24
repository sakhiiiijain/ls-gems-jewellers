"use client";
import { Rise } from "@/components/motion";
import type { Product } from "@/data/types";
import { ProductCard } from "./ProductCard";
import { useQuickView } from "./QuickView";

export function RelatedPieces({ products }: { products: Product[] }) {
  const { open, view } = useQuickView();
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {products.map((p, i) => <li key={p.slug}><Rise delay={i * 0.08} className="h-full"><ProductCard product={p} onQuickView={open} /></Rise></li>)}
      </ul>
      {view}
    </>
  );
}
