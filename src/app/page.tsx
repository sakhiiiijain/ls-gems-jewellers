import type { Metadata } from "next";
import { Campaign } from "@/components/home/Campaign";
import { Clay } from "@/components/home/Clay";
import { CollectionPlates } from "@/components/home/Collections";
import { Craft } from "@/components/home/Craft";
import { Featured } from "@/components/home/Featured";
import { InstagramGallery } from "@/components/home/Gallery";
import { Heritage } from "@/components/home/Heritage";
import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";
import { products } from "@/data/products";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Heritage />
      <Clay />
      <CollectionPlates />
      <Featured products={products.filter((p) => p.featured)} total={products.length} />
      <Craft />
      <Campaign />
      <Trust />
      <InstagramGallery />
    </>
  );
}
