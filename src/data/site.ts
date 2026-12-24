/**
 * Everything the business may need to change about itself lives here.
 * Source: lsgemsjewellers.com, read December 2026.
 */
export const site = {
  name: "L.S Gems & Jewellers",
  url: "https://lsgemsjewellers.com",
  since: 1986,
  description:
    "L.S Gems & Jewellers, Ajmer. Hallmarked 22K gold, Kundan, Polki and Meenakari jewellery from a family house founded in 1986. Prices on request.",
  story:
    "A family jewellery house in Churi Bazar, Ajmer. Founded in 1986 by Shri Subhash Soni and carried forward across three generations in hallmarked 22K gold.",
  address: ["Opp. Nagar Nigam, Hotel Ajmer Inn", "Churi Bazar, Ajmer, Rajasthan"],
  maps: "https://www.google.com/maps/search/?api=1&query=L.S+Gems+Jewellers+Opp+Nagar+Nigam+Hotel+Ajmer+Inn+Churi+Bazar+Ajmer",
  hours: ["Monday to Saturday, 11 am to 8 pm", "Sunday by appointment"],
  /** Retail desk; digits only, with country code */
  whatsapp: "919887996201",
  desks: [
    { desk: "Retail", person: "Shri Punit Soni", note: "Retail showroom, bridal consultations and bespoke pieces", number: "+91 98879 96201" },
    { desk: "Wholesale", person: "Shri Pawan Soni", note: "Trade supply and wholesale orders", number: "+91 94138 62371" },
    { desk: "Chairman", person: "Shri Subhash Soni", note: "Founder of the house", number: "+91 94146 17887" },
  ],
  instagram: { handle: "lalwani_gemsandjewels", url: "https://www.instagram.com/lalwani_gemsandjewels/" },
  interests: ["Bridal jewellery", "Necklaces and chokers", "Kadas and bangles", "Chains and men’s jewellery", "Mangalsutras", "A bespoke commission", "Exchanging old gold"],
};

export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;
