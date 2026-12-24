import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="min-h-[80vh]">
      <PageHead lines={["This page has", "gone missing."]}><p>The piece may have found its owner, or the address may have changed.</p></PageHead>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4 pb-32"><Link href="/collections" className="btn btn-solid">Browse the collections</Link><Link href="/" className="link">Return home</Link></div>
    </div>
  );
}
