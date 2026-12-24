"use client";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { Photo } from "@/components/ui/Photo";
import { InstagramIcon } from "@/components/ui/Instagram";
import { collections } from "@/data/collections";
import { site } from "@/data/site";
import { generalMessage, whatsapp } from "@/lib/enquiry";
import { useModal } from "@/lib/useModal";
import { nav } from "./nav";
import { ThemeToggle } from "./ThemeToggle";

const drape = [0.76, 0, 0.18, 1] as const;

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [preview, setPreview] = useState(0);
  const [seenPath, setSeenPath] = useState(pathname);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const megaButton = useRef<HTMLButtonElement>(null);
  const menuRef = useModal<HTMLDivElement>(menu, () => setMenu(false));

  if (seenPath !== pathname) { setSeenPath(pathname); setMega(false); setMenu(false); setHidden(false); }

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      setScrolled(scrollY > 40);
      if (Math.abs(scrollY - last) > 6) { setHidden(scrollY > last && scrollY > 500); last = scrollY; }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!mega) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(false); megaButton.current?.focus(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [mega]);
  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem)");
    const on = () => { if (wide.matches) setMenu(false); };
    wide.addEventListener("change", on);
    return () => wide.removeEventListener("change", on);
  }, []);

  const enter = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(true), 90); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(false), 220); };
  const clear = overHero && !scrolled && !mega;
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname === href);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        onFocus={() => setHidden(false)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMega(false); }}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-silk ${hidden && !mega ? "-translate-y-full" : ""} ${clear ? "text-ivory" : "bg-paper text-strong"}`}
      >
        <div className={`wrap flex items-center justify-between gap-3 sm:gap-8 transition-[height] duration-500 ease-silk ${scrolled ? "h-[4.25rem]" : "h-[4.75rem] lg:h-24"}`}>
          <Link href="/" aria-label={`${site.name}, home`}><Monogram /></Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {nav.map((n) =>
              n.mega ? (
                <div key={n.href} onPointerEnter={(e) => e.pointerType === "mouse" && enter()} onPointerLeave={(e) => e.pointerType === "mouse" && leave()} className="flex h-16 items-center">
                  <button ref={megaButton} type="button" aria-expanded={mega} aria-controls="mega" onClick={() => { clearTimeout(timer.current); setMega((v) => !v); }} className="link-quiet cursor-pointer whitespace-nowrap">{n.label}</button>
                </div>
              ) : (
                <Link key={n.href} href={n.href} aria-current={current(n.href) ? "page" : undefined} className="link-quiet whitespace-nowrap">{n.label}</Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-1">
            <Link href="/collections#search" aria-label="Search the collection" className="grid size-11 place-items-center transition-colors hover:text-gold"><Search size={20} strokeWidth={1.4} /></Link>
            <ThemeToggle />
            <button type="button" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)} className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"><Menu size={24} strokeWidth={1.3} /></button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <m.div id="mega" onPointerEnter={() => clearTimeout(timer.current)} onPointerLeave={leave}
              initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.6, ease: drape }}
              className="absolute inset-x-0 top-full hidden border-t border-strong/10 bg-paper text-strong lg:block">
              <div className="wrap grid grid-cols-[1fr_minmax(0,30rem)] gap-16 py-12">
                <div className="flex flex-col justify-between gap-8">
                  <ul className="grid grid-cols-2 gap-x-12">
                    {collections.map((c, i) => (
                      <li key={c.slug} className="border-b border-strong/12">
                        <Link href={`/collections/${c.slug}`} onPointerEnter={() => setPreview(i)} onFocus={() => setPreview(i)}
                          className={`flex items-baseline justify-between gap-4 py-3.5 font-serif text-[1.6rem] leading-tight transition-[padding,color] duration-500 ease-silk ${preview === i ? "pl-3 text-accent" : ""}`}>
                          {c.name}<span lang="hi" className="font-deva text-base text-gild">{c.hindi}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/collections" className="link self-start">View every creation</Link>
                </div>
                <div className="relative aspect-[5/4] overflow-hidden bg-plate">
                  <AnimatePresence initial={false}>
                    <m.div key={preview} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                      <Photo picture={{ ...collections[preview].image, alt: "" }} sizes="30rem" />
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menu && (
          <m.div ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: drape }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-espresso text-ivory lg:hidden">
            <div className="wrap flex h-[4.75rem] items-center justify-between">
              <Monogram always />
              <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="-mr-2 grid size-11 cursor-pointer place-items-center"><X size={26} strokeWidth={1.3} /></button>
            </div>
            <MobileLinks close={() => setMenu(false)} />
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileLinks({ close }: { close: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const go = (href: string) => (e: React.MouseEvent) => { if (href === pathname) { e.preventDefault(); close(); router.refresh(); } };
  return (
    <nav aria-label="Mobile" className="wrap pt-4 pb-12">
      <ul>
        {nav.map((n, i) => (
          <m.li key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.7 }} className="border-b border-ivory/15">
            {n.mega ? (
              <>
                <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left font-serif text-[2rem] leading-tight">
                  {n.label}<span aria-hidden className={`text-gold transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-600 ease-silk ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden" inert={!open}>
                    <li><Link href="/collections" onClick={go("/collections")} className="block py-2.5 text-lg text-gold">Every creation</Link></li>
                    {collections.map((c) => <li key={c.slug}><Link href={`/collections/${c.slug}`} onClick={go(`/collections/${c.slug}`)} className="block py-2.5 text-lg">{c.name}</Link></li>)}
                    <li className="h-4" />
                  </ul>
                </div>
              </>
            ) : (
              <Link href={n.href} onClick={go(n.href)} aria-current={pathname === n.href ? "page" : undefined} className="block py-3.5 font-serif text-[2rem] leading-tight aria-[current=page]:text-gold">{n.label}</Link>
            )}
          </m.li>
        ))}
      </ul>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer" className="link">Ask on WhatsApp</a>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><InstagramIcon /> @{site.instagram.handle}</a>
      </div>
    </nav>
  );
}
