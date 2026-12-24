import Image from "next/image";
import { site } from "@/data/site";

export function Monogram({ className = "", always = false }: { className?: string; always?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <Image src="/images/logo-mark.png" alt="" width={249} height={338} loading="eager" className="h-12 w-auto" />
      <span className={`font-serif text-[1.35rem] leading-none whitespace-nowrap ${always ? "" : "lg:hidden xl:inline"}`}>{site.name}</span>
    </span>
  );
}
