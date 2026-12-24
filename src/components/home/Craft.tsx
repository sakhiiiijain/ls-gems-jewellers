"use client";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Lines } from "@/components/motion";
import { Photo } from "@/components/ui/Photo";
import { editorial } from "@/data/imagery";
import type { Picture } from "@/data/types";

const crafts: { name: string; hindi: string; text: string; image: Picture }[] = [
  { name: "Meenakari", hindi: "मीनाकारी", text: "Powdered glass is laid into engraved gold and fired, one colour at a time. Reds and greens are Rajasthan’s signature.", image: { src: "/images/pieces/kada-padmakshi-granulated-floret-pair-65g-detail.jpg", alt: "Close view of gold kadas with red and green enamel florets" } },
  { name: "Kundan and Polki", hindi: "कुंदन पोलकी", text: "Uncut stones sit on foil and are held by thin strips of pure gold, pressed cold around each edge until it grips.", image: editorial.kundanMacro },
  { name: "Goldsmithing", hindi: "सुनारी", text: "Sheet and wire are hammered, drawn and soldered. The weight of a good kada is decided here, long before the polish.", image: editorial.anvil },
  { name: "Setting the stone", hindi: "जड़ाई", text: "Rubies, emerald tones and seed pearls are matched for colour, then set by eye so that no two neighbours compete.", image: editorial.setting },
  { name: "Finishing the heirloom", hindi: "विरासत", text: "Clasps are tested, edges softened and every piece weighed and hallmarked before it reaches the showroom.", image: { src: "/images/pieces/kada-rajwada-ghungroo-bell-pair-angle.jpg", alt: "A pair of gold kadas edged with small bells, resting on green silk" } },
];

export function Craft() {
  const [at, setAt] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAt(items.current.indexOf(e.target as HTMLLIElement)); }), { rootMargin: "-50% 0px -50% 0px" });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="on-dark relative bg-burgundy">
      <div className="lg:grid lg:grid-cols-2">
        <div className="sticky top-0 hidden h-screen overflow-hidden lg:block">
          <AnimatePresence initial={false}>
            <m.div key={at} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 1, ease: [0.76, 0, 0.18, 1] }}>
              <m.div className="absolute inset-0" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 0.8, 0.2, 1] }}><Photo picture={crafts[at].image} sizes="50vw" /></m.div>
            </m.div>
          </AnimatePresence>
        </div>
        <div className="wrap w-full py-20 lg:py-0 lg:pl-[clamp(3rem,7vw,8rem)]">
          <div className="lg:flex lg:min-h-[60vh] lg:items-end lg:pb-10"><Lines className="title" lines={["The art of", "craftsmanship"]} /></div>
          <ol>
            {crafts.map((c, i) => (
              <li key={c.name} ref={(el) => { items.current[i] = el; }} className="mt-14 lg:mt-0 lg:flex lg:min-h-[72vh] lg:items-center">
                <div className={`transition-opacity duration-700 ${at === i ? "" : "lg:opacity-35"}`}>
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden lg:hidden"><Photo picture={c.image} sizes="100vw" /></div>
                  <p lang="hi" className="font-deva text-2xl text-gold">{c.hindi}</p>
                  <h3 className="mt-2 text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05]">{c.name}</h3>
                  <p className="lede mt-5 max-w-[27rem] text-ivory/85">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="hidden h-[10vh] lg:block" />
        </div>
      </div>
    </section>
  );
}
