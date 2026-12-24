"use client";
import Link from "next/link";
import { ViewTransition } from "react";
import { Photo } from "@/components/ui/Photo";
import type { Product } from "@/data/types";
import { collectionName } from "@/lib/catalogue";
import { pieceMessage, whatsapp } from "@/lib/enquiry";

export function ProductCard({ product: p, onQuickView, sizes = "(min-width:64rem) 25vw, 50vw", feature = false }: { product: Product; onQuickView: (p: Product) => void; sizes?: string; feature?: boolean }) {
  const first = p.images[0];
  const second = p.images.find((i) => /-(detail|angle)\.jpg$/.test(i.src));
  return (
    <article className="group/card flex h-full flex-col">
      <div className={`relative overflow-hidden bg-espresso aspect-[4/5] ${feature ? "lg:aspect-auto lg:flex-1" : ""}`}>
        <Link href={`/creations/${p.slug}`} aria-label={p.name} className="absolute inset-0">
          <ViewTransition name={`piece-${p.slug}`} share="auto" default="none">
            <div className="absolute inset-0 overflow-hidden">
              <Photo picture={first} sizes={sizes} className="transition-transform duration-[1.4s] ease-silk group-hover/card:scale-[1.06]" />
            </div>
          </ViewTransition>
          {second && (
            <div aria-hidden className="absolute inset-0 hidden opacity-0 transition-opacity duration-700 group-hover/card:opacity-100 [@media(hover:hover)]:block">
              <Photo picture={{ ...second, alt: "", fit: undefined }} sizes={sizes} className="scale-[1.04]" />
            </div>
          )}
        </Link>
        <button type="button" onClick={() => onQuickView(p)} aria-label={`Quick view: ${p.name}`}
          className="absolute inset-x-3 bottom-3 hidden cursor-pointer bg-ivory py-3 text-espresso transition-[opacity,transform,background-color] duration-500 ease-silk hover:bg-gold focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:hover)]:block [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-hover/card:opacity-100">
          Quick view
        </button>
      </div>
      <div className={`flex flex-col pt-4 ${feature ? "" : "flex-1"}`}>
        <p className="text-[0.95rem] text-gold-ink">{collectionName(p.collections[0])}</p>
        <h3 className="mt-0.5 text-[1.3rem] leading-tight sm:text-[1.5rem]"><Link href={`/creations/${p.slug}`} className="link-quiet">{p.name}</Link></h3>
        <p className="mt-2 line-clamp-2 text-[0.98rem] leading-snug text-charcoal/80 max-sm:hidden">{p.description}</p>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-3 text-[0.98rem]">
          <span>{p.weight && <span className="block">{p.weight}</span>}Price on request</span>
          <a href={whatsapp(pieceMessage(p))} target="_blank" rel="noopener noreferrer" aria-label={`Inquire about ${p.name} on WhatsApp`} className="link text-burgundy">Inquire</a>
        </div>
      </div>
    </article>
  );
}
