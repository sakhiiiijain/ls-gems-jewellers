/** One picture. `placeholder` marks editorial stand-ins to be swapped for LGJ photography. */
export type Picture = {
  src: string;
  alt: string;
  /** CSS object-position, for art direction inside tall or wide frames */
  focus?: string;
  placeholder?: boolean;
  /** Show the whole photograph instead of filling the frame */
  fit?: "contain";
};

export type CollectionSlug =
  | "bridal" | "haar-chokers" | "kundan-polki" | "gold-chains" | "kadas-bangles"
  | "mangalsutras" | "mens" | "hathphool" | "matha-patti-tikka";

export type Collection = {
  slug: CollectionSlug;
  name: string;
  hindi: string;
  line: string;
  intro: string;
  image: Picture;
};

/** Leave out anything the business has not supplied. Missing fields are simply not shown. */
export type Product = {
  slug: string;
  name: string;
  collections: CollectionSlug[];
  description: string;
  images: Picture[];
  /** Stones, enamel and finish */
  detailing?: string;
  purity?: string;
  weight?: string;
  length?: string;
  reference?: string;
  featured?: boolean;
  /** Keep the entry but leave it off the website */
  hidden?: boolean;
};
