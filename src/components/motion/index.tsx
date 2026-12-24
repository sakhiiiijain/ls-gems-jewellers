"use client";
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

const silk = [0.22, 0.8, 0.2, 1] as const;
const drape = [0.76, 0, 0.18, 1] as const;
const once = { once: true, margin: "0px 0px -12% 0px" } as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}

/** A quiet rise. Use for supporting copy, not for every element. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div data-reveal className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={once} transition={{ duration: 1, delay, ease: silk }}>
      {children}
    </m.div>
  );
}

/** Heading lines lift out from behind a mask, one after the other. */
export function Lines({ lines, className, delay = 0, as: Tag = "h2", id }: { lines: string[]; className?: string; delay?: number; as?: "h1" | "h2" | "p"; id?: string }) {
  // The heading itself is observed: a fully masked line never intersects.
  const Root = { h1: m.h1, h2: m.h2, p: m.p }[Tag];
  return (
    <Root className={className} id={id} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
          <m.span data-reveal className="block" variants={{ hidden: { y: "112%" }, shown: { y: 0 } }} transition={{ duration: 1.15, delay: delay + i * 0.11, ease: silk }}>
            {line}{i < lines.length - 1 ? " " : ""}
          </m.span>
        </span>
      ))}
    </Root>
  );
}

/** A picture uncovered like cloth drawn from a display case. */
export function Unveil({ children, className, delay = 0, from = "bottom" }: { children: ReactNode; className?: string; delay?: number; from?: "bottom" | "left" | "right" }) {
  const start = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
  // The wrapper is observed, since a fully clipped element never intersects.
  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={once}>
      <m.div data-reveal className="h-full w-full" variants={{ hidden: { clipPath: start }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }} transition={{ duration: 1.35, delay, ease: drape }}>
        {children}
      </m.div>
    </m.div>
  );
}

/** Image drifts inside a fixed frame. The child must fill its parent. */
export function Parallax({ children, className, amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <m.div className="absolute inset-x-0" style={{ top: `-${amount}%`, bottom: `-${amount}%`, y: still ? 0 : y }}>{children}</m.div>
    </div>
  );
}

export function GoldLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <m.div aria-hidden data-reveal className={`h-px origin-left bg-gold ${className ?? ""}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay, ease: drape }} />;
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <m.span data-reveal style={{ opacity }}>{children} </m.span>;
}

/** Copy that comes into light word by word at reading pace. */
export function ReadingText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 48%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>)}
    </p>
  );
}
