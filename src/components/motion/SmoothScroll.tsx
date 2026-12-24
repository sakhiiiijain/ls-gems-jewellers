"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Eased wheel scrolling on fine pointers only; touch keeps its native feel. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const l = new Lenis({ lerp: 0.11, anchors: { offset: -90 }, autoRaf: true });
    lenis.current = l;
    // Dialogs and menus set data-locked on <html>; pause scrolling behind them.
    const watch = new MutationObserver(() => (document.documentElement.dataset.locked ? l.stop() : l.start()));
    watch.observe(document.documentElement, { attributeFilter: ["data-locked"] });
    return () => { watch.disconnect(); l.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => { if (!location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true }); }, [pathname]);
  return null;
}
