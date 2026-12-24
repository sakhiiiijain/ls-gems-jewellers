import { collections } from "@/data/collections";
import { products } from "@/data/products";
import type { CollectionSlug, Product } from "@/data/types";

export const collectionName = (slug: CollectionSlug) => collections.find((c) => c.slug === slug)?.name ?? "";
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const inCollection = (slug: CollectionSlug) => products.filter((p) => p.collections.includes(slug));

export const sorts = [
  { value: "curated", label: "Curated order" },
  { value: "name", label: "Name, A to Z" },
  { value: "name-desc", label: "Name, Z to A" },
  { value: "collection", label: "By collection" },
] as const;
export type Sort = (typeof sorts)[number]["value"];

const fold = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Every word typed must begin a word in the piece's name, copy, reference or collections. */
export function search(list: Product[], query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter((p) => {
    const text = fold([p.name, p.description, p.reference, p.detailing, ...p.collections.map(collectionName)].filter(Boolean).join(" "));
    return words.every((w) => text.startsWith(w) || new RegExp(`[^a-z0-9]${w.replace(/[^a-z0-9]/g, "\\$&")}`).test(text));
  });
}

export function sortBy(list: Product[], sort: Sort) {
  const out = [...list];
  if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") out.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "collection") {
    const at = (p: Product) => collections.findIndex((c) => c.slug === p.collections[0]);
    out.sort((a, b) => at(a) - at(b));
  }
  return out;
}

export function related(p: Product, n = 4) {
  const score = (o: Product) => o.collections.filter((c) => p.collections.includes(c)).length;
  return products.filter((o) => o.slug !== p.slug).sort((a, b) => score(b) - score(a)).slice(0, n);
}
