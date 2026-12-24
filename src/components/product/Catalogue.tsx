"use client";
import { AnimatePresence, m } from "framer-motion";
import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { collections } from "@/data/collections";
import type { CollectionSlug, Product } from "@/data/types";
import { generalMessage, whatsapp } from "@/lib/enquiry";
import { search, sortBy, sorts, type Sort } from "@/lib/catalogue";
import { ProductCard } from "./ProductCard";
import { useQuickView } from "./QuickView";

/** Search, filter and sort. State is mirrored to the URL so a view can be shared. */
export function Catalogue({ products, filterable = true }: { products: Product[]; filterable?: boolean }) {
  const [query, setQuery] = useState("");
  const [only, setOnly] = useState<CollectionSlug | "all">("all");
  const [sort, setSort] = useState<Sort>("curated");
  const ready = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const q = useDeferredValue(query);
  const { open, view } = useQuickView();

  useEffect(() => {
    const read = () => {
      const u = new URLSearchParams(location.search);
      setQuery(u.get("q") ?? "");
      const c = u.get("collection"); setOnly(collections.some((x) => x.slug === c) ? (c as CollectionSlug) : "all");
      const s = u.get("sort"); setSort(sorts.some((x) => x.value === s) ? (s as Sort) : "curated");
      ready.current = true;
    };
    read();
    const focus = () => { if (location.hash === "#search") input.current?.focus(); };
    focus();
    addEventListener("popstate", read); addEventListener("hashchange", focus);
    return () => { removeEventListener("popstate", read); removeEventListener("hashchange", focus); };
  }, []);
  useEffect(() => {
    if (!ready.current) return;
    const u = new URLSearchParams();
    if (query) u.set("q", query);
    if (only !== "all") u.set("collection", only);
    if (sort !== "curated") u.set("sort", sort);
    const next = location.pathname + (u.size ? `?${u}` : "") + location.hash;
    if (next !== location.pathname + location.search + location.hash) history.replaceState(history.state, "", next);
  }, [query, only, sort]);

  const shown = useMemo(() => sortBy(search(products, q).filter((p) => only === "all" || p.collections.includes(only)), sort), [products, q, only, sort]);
  const filters = useMemo(() => collections.filter((c) => products.some((p) => p.collections.includes(c.slug))), [products]);
  const reset = () => { setQuery(""); setOnly("all"); };

  return (
    <section aria-label="Creations" className="wrap pb-32">
      <h2 className="sr-only">Browse the creations</h2>
      <div id="search" className="flex flex-col gap-6 border-b border-espresso/15 pb-6 md:flex-row md:items-end md:justify-between">
        <label className="relative block w-full md:max-w-sm">
          <span className="sr-only">Search creations</span>
          <Search size={19} strokeWidth={1.4} className="absolute top-1/2 left-0 -translate-y-1/2" />
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or craft" className="field pr-11 pl-8 placeholder:text-charcoal/70 [&::-webkit-search-cancel-button]:hidden" />
          {query && <button type="button" onClick={() => { setQuery(""); input.current?.focus(); }} aria-label="Clear search" className="absolute top-0 right-0 grid size-11 cursor-pointer place-items-center"><X size={17} /></button>}
        </label>
        <label className="flex items-center gap-3">
          <span className="whitespace-nowrap text-charcoal/75">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field cursor-pointer pr-2">
            {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>
      {filterable && filters.length > 1 && (
        <div role="group" aria-label="Filter by collection" className="-mx-[var(--gutter)] flex gap-x-7 overflow-x-auto px-[var(--gutter)] py-3 [scrollbar-width:none] lg:flex-wrap">
          {[{ slug: "all" as const, name: "All" }, ...filters].map((c) => (
            <button key={c.slug} type="button" aria-pressed={only === c.slug} onClick={() => setOnly(c.slug)}
              className="relative cursor-pointer py-3 whitespace-nowrap text-charcoal/75 transition-colors hover:text-espresso aria-pressed:text-burgundy">
              {c.name}{only === c.slug && <m.span layoutId="filter" className="absolute inset-x-0 bottom-2 h-px bg-burgundy" />}
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite" className="py-5 text-charcoal/75">{shown.length === 1 ? "1 creation" : `${shown.length} creations`}</p>

      {shown.length ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => {
              // Every ninth piece is given a larger plate, so the page reads as curated.
              const feature = i % 9 === 0 && shown.length > 4;
              return (
                <m.li key={p.slug} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }} className={feature ? "col-span-2 row-span-1 lg:row-span-2" : ""}>
                  <ProductCard product={p} onQuickView={open} feature={feature} sizes={feature ? "(min-width:64rem) 50vw, 100vw" : undefined} />
                </m.li>
              );
            })}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="max-w-xl py-16">
          <h2 className="title">Nothing matches that yet.</h2>
          <p className="lede mt-5">Try another word, or tell us what you have in mind and we will look for it with you.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {(query || only !== "all") && <button type="button" onClick={reset} className="btn">Show everything</button>}
            <a href={whatsapp(query ? `Hello L.S Gems & Jewellers, I am looking for: ${query}` : generalMessage)} target="_blank" rel="noopener noreferrer" className="link">Ask on WhatsApp</a>
          </div>
        </div>
      )}
      {view}
    </section>
  );
}
