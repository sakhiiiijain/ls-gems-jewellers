import { site } from "@/data/site";

/** WhatsApp link to the retail desk with the message already written. */
export function whatsapp(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function pieceMessage(p: { name: string; reference?: string; slug: string }) {
  const ref = p.reference ? ` (ref. ${p.reference})` : "";
  return `Hello L.S Gems & Jewellers, I would like to know more about the ${p.name}${ref}. Could you share the price and availability?\n${site.url}/creations/${p.slug}`;
}

export const generalMessage = "Hello L.S Gems & Jewellers, I would like some help choosing a piece.";
