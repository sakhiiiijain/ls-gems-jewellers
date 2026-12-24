"use client";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/types";
import { collectionName } from "@/lib/catalogue";
import { pieceMessage, whatsapp } from "@/lib/enquiry";
import { useModal } from "@/lib/useModal";
import { Facts } from "./Facts";
import { Gallery } from "./Gallery";

export function useQuickView() {
  const [piece, setPiece] = useState<Product | null>(null);
  return { open: setPiece, view: <QuickView product={piece} close={() => setPiece(null)} /> };
}

function QuickView({ product: p, close }: { product: Product | null; close: () => void }) {
  const ref = useModal<HTMLDivElement>(!!p, close);
  return (
    <AnimatePresence>
      {p && (
        <m.div key="veil" className="fixed inset-0 z-[70] flex items-end justify-center bg-espresso/70 md:items-center md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} onClick={(e) => e.target === e.currentTarget && close()}>
          <m.div ref={ref} role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent
            initial={{ y: 60 }} animate={{ y: 0 }} exit={{ y: 30, transition: { duration: 0.3 } }} transition={{ duration: 0.6, ease: [0.22, 0.8, 0.2, 1] }}
            className="relative grid max-h-[92dvh] w-full max-w-5xl overflow-y-auto bg-ivory md:max-h-[84vh] md:min-h-[34rem] md:grid-cols-2">
            <Gallery key={p.slug} images={p.images} slug={p.slug} compact />
            <div className="flex flex-col justify-center gap-5 p-6 pb-9 sm:p-10">
              <div>
                <p className="text-gold-ink">{collectionName(p.collections[0])}</p>
                <h2 className="mt-1 text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">{p.name}</h2>
              </div>
              <p>{p.description}</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={whatsapp(pieceMessage(p))} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Inquire on WhatsApp</a>
                <Link href={`/creations/${p.slug}`} onClick={close} className="link">View full details</Link>
              </div>
              <Facts product={p} />
            </div>
            <button type="button" onClick={close} aria-label="Close quick view" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center bg-ivory text-espresso hover:text-burgundy"><X strokeWidth={1.3} /></button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
