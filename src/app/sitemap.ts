import type { MetadataRoute } from "next";
import { collections, goldJewellery } from "@/data/collections";
import { products } from "@/data/products";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/heritage", "/collections", "/contact", "/policies", ...[...collections, goldJewellery].map((c) => `/collections/${c.slug}`), ...products.map((p) => `/creations/${p.slug}`)].map((u) => ({ url: `${site.url}${u}/` }));
}
