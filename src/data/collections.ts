import { editorial } from "./imagery";
import type { Collection } from "./types";

const piece = (file: string, alt: string) => ({ src: `/images/pieces/${file}.jpg`, alt });

export const collections: Collection[] = [
  { slug: "bridal", name: "Bridal Jewellery", hindi: "दुल्हन", line: "Rani haars, hathphools and matha pattis for the day itself.", intro: "Suites and single heirlooms for the wedding day, from the matha patti at the hairline to the hathphool at the hand.", image: editorial.brideVermilion },
  { slug: "haar-chokers", name: "Haar & Chokers", hindi: "हार", line: "Long haars, haslis and collars with matching earrings.", intro: "Long rani haars strung with seed pearls, close haslis and sunburst collars, most with their own earrings.", image: piece("necklace-chand-gajaraj-basra-pearl-53g", "Pearl and kundan haar with matching earrings") },
  { slug: "kundan-polki", name: "Kundan & Polki", hindi: "कुंदन", line: "Uncut stones held in pure gold.", intro: "Uncut polki and kundan settings, worked into necklaces, kadas and hathphools with rubies, emerald tones and enamel.", image: piece("necklace-moti-floret-haar-62g", "Choker of floral kundan medallions with pearl halos") },
  { slug: "gold-chains", name: "Gold Chains", hindi: "ज़ंजीर", line: "Cuban links, jaali work and two-tone gold.", intro: "Solid 22K chains, from flat Cuban links to heavy filigree and medallion work.", image: piece("chain-maharaja-medallion-71g-24in", "Heavy gold chain of filigree medallions") },
  { slug: "kadas-bangles", name: "Kadas & Bangles", hindi: "कड़ा", line: "Granulated, enamelled and openable pairs.", intro: "Kada pairs in granulated gold, enamel and carved relief, many opening on a screw pin.", image: piece("kada-maharani-ruby-kundan-orb-pair", "Pair of openable gold kadas with ruby and kundan petals") },
  { slug: "mangalsutras", name: "Mangalsutras", hindi: "मंगलसूत्र", line: "Black beads and fine gold for every day.", intro: "Light 22K mangalsutras with black spinel beads and small gold drops, made to be worn daily.", image: piece("mangalsutra-kalash-tassel-drop-8g-18in", "Gold mangalsutra with black beads and a kalash drop") },
  { slug: "mens", name: "Men’s Jewellery", hindi: "पुरुष", line: "Lion-head bracelets and heavy chains.", intro: "Sculpted lion and tiger bracelets, Cuban links and the heavier royal chains.", image: piece("bracelet-royal-lion-tiger-heavy-31g", "Two gold bracelets with facing lion and tiger heads") },
  { slug: "hathphool", name: "Hathphool", hindi: "हथफूल", line: "A flower for the hand, joined to its ring.", intro: "Bridal hand ornaments: a wristlet, a line of stations and a ring, in Jadau and Meenakari.", image: piece("hathphool-sp21-839", "Gold hathphool with polki florets shown on a hand form") },
  { slug: "matha-patti-tikka", name: "Matha Patti & Tikka", hindi: "माथा पट्टी", line: "Borlas, crescents and drops for the brow.", intro: "Rajasthani borlas, crescent matha pattis and single maang tikkas set with polki and ruby.", image: piece("mathapatti-sp63-1178", "Crescent matha patti with polki drops") },
];

/** A cross-section rather than a category: solid gold pieces for wearing beyond the wedding. */
export const goldJewellery = {
  slug: "gold-jewellery", name: "Gold Jewellery", hindi: "सोना", line: "Chains, kadas, bracelets and mangalsutras in 22K.",
  intro: "Chains, kadas, bracelets and mangalsutras in hallmarked 22K, chosen for wearing long after the wedding.",
  image: piece("kada-rajwada-ghungroo-bell-pair", "Pair of gold kadas edged with ghungroo bells"),
  includes: ["gold-chains", "kadas-bangles", "mens", "mangalsutras"],
};
