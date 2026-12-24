"use client";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { ViewTransition, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Photo } from "@/components/ui/Photo";
import type { Picture } from "@/data/types";
import { useModal } from "@/lib/useModal";

export function Gallery({ images, slug, compact = false }: { images: Picture[]; slug: string; compact?: boolean }) {
  const [at, setAt] = useState(0);
  const [full, setFull] = useState(false);
  const [lens, setLens] = useState<string | null>(null);
  const start = useRef(0);
  const dialog = useModal<HTMLDivElement>(full, () => setFull(false));
  const many = images.length > 1;
  const step = (d: number) => setAt((v) => (v + d + images.length) % images.length);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { start.current = e.touches[0].clientX; },
    onTouchEnd: (e: React.TouchEvent) => { const d = e.changedTouches[0].clientX - start.current; if (many && Math.abs(d) > 45) step(d < 0 ? 1 : -1); },
  };
  const frame = (
    <div {...swipe} className={`relative overflow-hidden bg-[#ece5d6] ${compact ? "aspect-[4/5] md:h-full md:aspect-auto" : "aspect-[4/5]"}`}
      onPointerMove={(e) => { if (e.pointerType !== "mouse" || compact) return; const b = e.currentTarget.getBoundingClientRect(); setLens(`${((e.clientX - b.left) / b.width) * 100}% ${((e.clientY - b.top) / b.height) * 100}%`); }}
      onPointerLeave={() => setLens(null)}>
      <AnimatePresence initial={false}>
        <m.div key={at} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div className="absolute inset-0 transition-transform duration-500 ease-silk" style={{ transformOrigin: lens ?? "50% 50%", transform: lens ? "scale(1.7)" : "none" }}>
            <Photo picture={images[at]} sizes={compact ? "(min-width:48rem) 28rem, 100vw" : "(min-width:64rem) 55vw, 100vw"} eager={at === 0 && !compact} />
          </div>
        </m.div>
      </AnimatePresence>
      {!compact && <button type="button" onClick={() => setFull(true)} aria-label="View photograph full screen" className="absolute right-4 bottom-4 grid size-12 cursor-pointer place-items-center bg-ivory text-espresso transition-colors hover:bg-gold"><Maximize2 size={18} strokeWidth={1.4} /></button>}
      {many && compact && (
        <div className="absolute bottom-3 left-3 flex gap-1">
          {[-1, 1].map((d) => <button key={d} type="button" onClick={() => step(d)} aria-label={d < 0 ? "Previous photograph" : "Next photograph"} className="grid size-11 cursor-pointer place-items-center bg-ivory text-espresso hover:bg-gold">{d < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}</button>)}
        </div>
      )}
    </div>
  );
  return (
    <>
      {compact ? frame : <ViewTransition name={`piece-${slug}`} share="auto" default="none">{frame}</ViewTransition>}
      {many && !compact && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-0.5">
          {images.map((im, i) => (
            <li key={im.src + i}><button type="button" onClick={() => setAt(i)} aria-label={`Photograph ${i + 1} of ${images.length}`} aria-current={i === at}
              className="relative block h-28 w-[5.6rem] cursor-pointer overflow-hidden outline outline-1 outline-transparent transition-[outline-color,opacity] duration-300 aria-[current=false]:opacity-65 aria-[current=false]:hover:opacity-100 aria-[current=true]:outline-gold-ink"><Photo picture={{ ...im, alt: "" }} sizes="6rem" /></button></li>
          ))}
        </ul>
      )}
      {full && createPortal(
        <div ref={dialog} role="dialog" aria-modal="true" aria-label="Photograph viewer" data-lenis-prevent className="fixed inset-0 z-[80] bg-espresso text-ivory [animation:veil_.4s]"
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }} {...swipe}>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-resolution original on demand */}
          <img src={images[at].src} alt={images[at].alt} className="absolute inset-0 h-full w-full object-contain p-4 sm:p-14" />
          <button type="button" onClick={() => setFull(false)} aria-label="Close" className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center bg-espresso hover:text-gold"><X strokeWidth={1.3} /></button>
          {many && <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="absolute bottom-5 left-5 grid size-12 cursor-pointer place-items-center border border-ivory/40 bg-espresso hover:border-gold hover:text-gold"><ChevronLeft strokeWidth={1.3} /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="absolute bottom-5 left-20 grid size-12 cursor-pointer place-items-center border border-ivory/40 bg-espresso hover:border-gold hover:text-gold"><ChevronRight strokeWidth={1.3} /></button>
          </>}
        </div>, document.body)}
    </>
  );
}
