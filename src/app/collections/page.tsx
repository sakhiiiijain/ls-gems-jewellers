import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Catalogue } from "@/components/product/Catalogue";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "The Collections",
  description: `Browse ${products.length} creations in hallmarked 22K gold: haars, kadas, chains, mangalsutras, hathphools and matha pattis. Prices on request.`,
  alternates: { canonical: "/collections" },
};

export default function Page() {
  return (
    <>
      <PageHead lines={["The collections"]}><p>Every creation in the house, photographed as made. Tell us which one you are drawn to and we will share its price that day.</p></PageHead>
      <Catalogue products={products} />
    </>
  );
}
