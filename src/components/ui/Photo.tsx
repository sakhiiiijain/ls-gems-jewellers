"use client";
import Image from "next/image";
import { useState } from "react";
import type { Picture } from "@/data/types";

/** Fills its (positioned) parent. Fades in on load and degrades to a quiet plate on error. */
export function Photo({ picture, sizes, className = "", eager = false }: { picture: Picture; sizes: string; className?: string; eager?: boolean }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  if (state === "error")
    return <div role="img" aria-label={picture.alt} className="absolute inset-0 grid place-items-center bg-[#e9e1d0] p-6 text-center font-serif text-lg text-charcoal/70">Photograph unavailable</div>;
  return (
    <Image
      src={picture.src} alt={picture.alt} fill sizes={sizes} quality={eager ? 80 : 70}
      preload={eager} fetchPriority={eager ? "high" : undefined}
      style={{ objectPosition: picture.focus }}
      ref={(el) => { if (el?.complete && el.naturalWidth) setState("ready"); }}
      onLoad={() => setState("ready")} onError={() => setState("error")}
      className={`${picture.fit === "contain" ? "object-contain" : "object-cover"} ${className} ${eager || state === "ready" ? "" : "bg-gold/10"}`}
    />
  );
}
