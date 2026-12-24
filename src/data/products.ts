import type { Product } from "./types";

/**
 * The catalogue. To add a piece, copy an entry, give it a unique slug and place its
 * photographs in public/images/pieces. The first image is used on the card; a second
 * whose file name ends in -detail or -angle appears on hover. Leave out any field you
 * do not have: it simply will not be shown. Prices are always on request.
 */
const all: Product[] = [
  {
    slug: "necklace-chand-gajaraj-basra-pearl-53g",
    name: "The Chandrika Gajaraj & Basra Seed Pearl Heirloom Haar Suite",
    collections: [
      "haar-chokers",
      "kundan-polki",
      "bridal"
    ],
    description: "Exquisite 53.85-gram 22K BIS 916 hallmarked bridal heirloom haar featuring five cascading strands of hand-woven Basra seed pearls on either flank. Anchored by sculpted temple gold Gajaraj elephants perched upon crescent chand arches, centering an ornate polki kundan and teardrop jadeite medallion with ruby rimming and matching crescent earrings.",
    detailing: "5-Strand Basra Pearls, Crescent Chand Motif, Sculpted Gajaraj Elephants & Polki Kundan",
    purity: "22K, BIS 916 hallmarked",
    weight: "53.85 g",
    reference: "BRIDAL-HAAR / 53.85G",
    images: [
      {
        src: "/images/pieces/necklace-chand-gajaraj-basra-pearl-53g.jpg",
        alt: "The Chandrika Gajaraj & Basra Seed Pearl Heirloom Haar Suite"
      }
    ],
    featured: true
  },
  {
    slug: "kada-maharani-ruby-kundan-orb-pair",
    name: "The Maharani Openable Ruby-Kundan & Granulated Orb 22K Gold Kada Pair",
    collections: [
      "kadas-bangles",
      "kundan-polki"
    ],
    description: "Masterfully crafted 22K hallmarked gold broad openable kada pair featuring a perimeter of textured, gleaming granular gold spheres. The central broad band showcases teardrop leaf motifs inlaid with luminous pigeon-blood rubies and syndicate kundan, secured with an ornate threaded cylindrical screw-pin clasp.",
    detailing: "Teardrop Leaf Filigree, Pigeon-Blood Red Rubies & Uncut Syndicate Kundan",
    purity: "22K, BIS 916 hallmarked",
    weight: "58.20 g",
    reference: "OPNABLE-KADA / RUBY-KUNDAN-628",
    images: [
      {
        src: "/images/pieces/kada-maharani-ruby-kundan-orb-pair.jpg",
        alt: "The Maharani Openable Ruby-Kundan & Granulated Orb 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-maharani-ruby-kundan-orb-pair-angle.jpg",
        alt: "The Maharani Openable Ruby-Kundan & Granulated Orb 22K Gold Kada Pair, second angle",
        fit: "contain"
      }
    ],
    featured: true
  },
  {
    slug: "hathphool-sp21-839",
    name: "The Padmavati Royal Jadau Polki Hathphool",
    collections: [
      "hathphool",
      "kundan-polki",
      "bridal"
    ],
    description: "Royal heritage 22K gold bridal Jadau Hathphool boasting a grand oval medallion with syndicate polki kundan and emerald florets, connected via alternating ruby-bezel geometric stations to a breathtaking emerald-centered polki cluster ring.",
    detailing: "Syndicate Polki Kundan, Emerald Centerpiece & Ruby Bezel Links",
    purity: "22K, BIS 916 hallmarked",
    weight: "25.75 g",
    reference: "SP-21 / 839",
    images: [
      {
        src: "/images/pieces/hathphool-sp21-839.jpg",
        alt: "The Padmavati Royal Jadau Polki Hathphool"
      }
    ],
    featured: true
  },
  {
    slug: "chain-maharaja-medallion-71g-24in",
    name: "The Maharaja Grand Medallion & Lattice 22K Gold Chain (24\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Extraordinary 71.00-gram ultra-heavyweight 22K BIS 916 hallmarked solid gold Maharaja chain in a sovereign 24-inch length. Handcrafted with filigree lattice-jaali cylindrical barrels, cross-engraved circular rosette side links, and a bold lower crescent-dome medallion weave built for ceremonial grandeur.",
    detailing: "Lattice Jaali Cylinders, Engraved Rosette Links & Crescent-Dome Weave",
    purity: "22K, BIS 916 hallmarked",
    weight: "71.00 g",
    length: "24 inches",
    reference: "ROYAL-NAWABI / 71.00G",
    images: [
      {
        src: "/images/pieces/chain-maharaja-medallion-71g-24in.jpg",
        alt: "The Maharaja Grand Medallion & Lattice 22K Gold Chain (24\")"
      }
    ],
    featured: true
  },
  {
    slug: "mathapatti-sp63-1178",
    name: "The Chandrika Chand-Jhumki Bridal Mathapatti",
    collections: [
      "matha-patti-tikka",
      "bridal"
    ],
    description: "An heirloom 22K pure hallmarked gold bridal Mathapatti featuring a regal crescent moon (Chand) centerpiece enclosing a sculpted 3D golden jhumki, embellished with soft Meenakari enamel, emerald florets, and dual-layered teardrop polki fringe bands.",
    detailing: "Crescent Chand Medallion with Inner Jhumki, Meenakari Enamel & Ruby Fringe",
    purity: "22K, BIS 916 hallmarked",
    weight: "40.05 g",
    reference: "SP-63 / 1178",
    images: [
      {
        src: "/images/pieces/mathapatti-sp63-1178.jpg",
        alt: "The Chandrika Chand-Jhumki Bridal Mathapatti"
      }
    ],
    featured: true
  },
  {
    slug: "kada-rajwada-ghungroo-bell-pair",
    name: "The Rajwada Ghungroo-Bell & Floral Filigree 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Imperial Rajasthani 22K hallmarked antique gold bridal kada pair. Showcases concentric relief floral bands bordered by intricate gold granulation and adorned with an ornate peripheral fringe of hand-sculpted ghungroo-bell droplet finials that create subtle festive motion.",
    detailing: "Concentric Floral Filigree, Granular Gold Beads & Sculpted Bell Droplets",
    purity: "22K, BIS 916 hallmarked",
    weight: "54.50 g",
    reference: "HERITAGE-KADA / GHUNGROO-BELL",
    images: [
      {
        src: "/images/pieces/kada-rajwada-ghungroo-bell-pair.jpg",
        alt: "The Rajwada Ghungroo-Bell & Floral Filigree 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-rajwada-ghungroo-bell-pair-angle.jpg",
        alt: "The Rajwada Ghungroo-Bell & Floral Filigree 22K Gold Kada Pair, second angle",
        fit: "contain"
      }
    ],
    featured: true
  },
  {
    slug: "necklace-kalka-peacock-meenakari-haar",
    name: "The Mayur Kalka Royal Blue Meenakari & Pearl Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "An imperial 22K hallmarked gold Rani Haar featuring woven seed pearl bands transitioning into dual-strand chains with square green Meenakari plaques and polki stations. The magnificent Kalka (paisley/peacock) centerpiece displays a brilliant royal blue enamel feather inlaid with uncut syndicate polki opposite a chiseled gold blooming branch, framed in rubies and suspended natural emerald bead drops. Paired with matching earrings.",
    detailing: "Royal Blue Meenakari Kalka Feather, Sculpted Gold Floral Branch, Basra Seed Pearls & Emerald Lorial Drops",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-RH / KALKA-MEENA",
    images: [
      {
        src: "/images/pieces/necklace-kalka-peacock-meenakari-haar.jpg",
        alt: "The Mayur Kalka Royal Blue Meenakari & Pearl Haar Suite"
      }
    ],
    featured: true
  },
  {
    slug: "bracelet-heavy-lion-chain-30g",
    name: "The Imperial Heavy Double Lion-Head 22K Gold Chain Bracelets",
    collections: [
      "mens"
    ],
    description: "Substantial 30-gram heavyweight 22K BIS 916 hallmarked solid gold sovereign chain bracelets. Crafted with a bold multi-strand braided foxtail wheat link terminating in twin confronting sculpted lion heads adorned with hand-painted black enamel mane detailing, vivid ruby-red and ivory eyes, and a solid interlocking center ring.",
    detailing: "Heavy 3D Sculpted Lion Heads, Black Enamel Mane Stripes, Ruby & Ivory Eye Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "30.03 g / 30.30 g",
    reference: "EF-LION-CHAIN / 30G",
    images: [
      {
        src: "/images/pieces/bracelet-heavy-lion-chain-30g.jpg",
        alt: "The Imperial Heavy Double Lion-Head 22K Gold Chain Bracelets"
      }
    ],
    featured: true
  },
  {
    slug: "necklace-rani-haar-gaja",
    name: "The Royal Gajaraj Heritage Pearl Rani Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "Our signature showroom bridal masterpiece featured in our royal campaign: An authentic 22K hallmarked gold Rani Haar showcasing five cascading rows of micro-woven seed pearls, Meenakari spacer bars, and an imperial temple pendant sculpted with a ceremonial royal elephant (Gaja) procession, paired with grand matching chandelier Jhumkas.",
    detailing: "Woven Seed Pearls, Elephant Procession (Gaja) Relief & Chandelier Jhumkas",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-RH / GAJA",
    images: [
      {
        src: "/images/pieces/necklace-rani-haar-gaja.jpg",
        alt: "The Royal Gajaraj Heritage Pearl Rani Haar Suite"
      },
      {
        src: "/images/pieces/necklace-rani-haar-gaja-full.jpg",
        alt: "The Royal Gajaraj Heritage Pearl Rani Haar Suite, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "kada-greek-key-pair",
    name: "The Sovereign Greek-Key Designer 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "As featured in our Sovereign Luxe 2026 campaign: A distinguished pair of solid 22K hallmarked gold designer kadas blending Greco-Roman architectural aesthetics with modern Italian goldsmithing. Displays black enamel Greek-key meander relief, precision mirror-faceted gold rails, and square floral rosette junction blocks with satin-brushed gold contours.",
    detailing: "Black Meander Greek-Key Enamel, High-Polish Faceted Gold Rails, Satin Finish & Fluted Rope Edges",
    purity: "22K, BIS 916 hallmarked",
    reference: "SOVEREIGN-KADA / GREEK-KEY",
    images: [
      {
        src: "/images/pieces/kada-greek-key-pair.jpg",
        alt: "The Sovereign Greek-Key Designer 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-greek-key-pair-full.jpg",
        alt: "The Sovereign Greek-Key Designer 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-miami-cuban-41g-21in",
    name: "The Sovereign Heavy 22K Gold Miami Cuban Chain (21.5\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Substantial 41.58-gram heavyweight 22K BIS 916 hallmarked solid gold Miami Cuban neck chain in a commanding 21.5-inch drape. Hand-finished with densely interlocking mirror-polished oval Cuban links and secured with a precision fluted push-lock box clasp for enduring heirloom presence.",
    detailing: "Heavy Solid Interlocking Miami Cuban Links & Fluted Push-Lock Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "41.58 g",
    length: "21.5 inches",
    reference: "SOVEREIGN-CHAIN / 41.58G",
    images: [
      {
        src: "/images/pieces/chain-miami-cuban-41g-21in.jpg",
        alt: "The Sovereign Heavy 22K Gold Miami Cuban Chain (21.5\")"
      }
    ]
  },
  {
    slug: "hathphool-sp11-788",
    name: "Aura Lotus Meenakari Gold Bridal Hathphool",
    collections: [
      "hathphool",
      "bridal"
    ],
    description: "Handcrafted 22K hallmarked gold bridal Hathphool featuring an ornate floral lotus Meenakari medallion with an emerald-green cabochon, accented by ruby stations and connected to an adjustable matching lotus ring.",
    detailing: "Lotus Meenakari, Emerald Cabochon & Ruby Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "22.63 g",
    reference: "SP-11 / 788",
    images: [
      {
        src: "/images/pieces/hathphool-sp11-788.jpg",
        alt: "Aura Lotus Meenakari Gold Bridal Hathphool"
      }
    ]
  },
  {
    slug: "necklace-zewar-gulab-choker",
    name: "The Gwalior Zewar-e-Gulab Royal Temple Choker Suite",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "Imperial Gwalior royal court inspired 22K gold double-tier choker and chandelier earring suite. Features an upper collar of radiating floral chakra medallions with a teardrop emerald, above a heavy sculpted hasli band of jaali filigree, peacock motifs, continuous ruby rails, and suspended gold melon beads.",
    detailing: "Syndicate Polki Kundan (21.83 Ct), Teardrop Emerald & Calibrated Ruby Rails",
    purity: "22K, BIS 916 hallmarked",
    reference: "Zewar Gulab (Gwalior) / 20 CT",
    images: [
      {
        src: "/images/pieces/necklace-zewar-gulab-choker.jpg",
        alt: "The Gwalior Zewar-e-Gulab Royal Temple Choker Suite"
      }
    ]
  },
  {
    slug: "bracelet-sovereign-lion-tiger-chain",
    name: "The Sovereign Double Lion & Tiger Head Wheat Chain Bracelets",
    collections: [
      "mens"
    ],
    description: "As featured in our Sovereign Luxe 2026 campaign: Pure 22K solid hallmarked gold royal statement bracelets. Handcrafted with an intricate French rope/wheat chain terminating in twin three-dimensional sculpted predatory heads—featuring twin lion heads with ruby cabochon eyes and twin tiger heads with hand-painted black enamel stripes gripping an interlocking gold ring.",
    detailing: "3D Sculpted Facing Lion & Tiger Heads, Ruby Cabochon Eyes & Black Enamel Stripes",
    purity: "22K, BIS 916 hallmarked",
    weight: "Lion: 9.93 g, Tiger: 10.25 g",
    reference: "EF-LION-CHAIN / LION-TIGER",
    images: [
      {
        src: "/images/pieces/bracelet-lion-tiger-sovereign-chain.jpg",
        alt: "The Sovereign Double Lion & Tiger Head Wheat Chain Bracelets"
      }
    ]
  },
  {
    slug: "mangalsutra-kalash-tassel-drop-8g-18in",
    name: "The Soubhagya Kalash & Tassel 22K Gold Mangalsutra (18\")",
    collections: [
      "mangalsutras"
    ],
    description: "Graceful 18-inch 22K BIS 916 hallmarked solid gold mangalsutra (7.87g net gold). Designed with alternating sacred black spinel beads and fluted gold cylinders leading to a chevron V-drop, anchored by an auspicious sculpted Kalash vessel pendant finished with fluid gold tassel beads.",
    detailing: "Sacred Black Spinel Beads, Sculpted Kalash Finial & Articulated Gold Tassels",
    purity: "22K, BIS 916 hallmarked",
    weight: "7.87 g",
    length: "18 inches",
    reference: "MANGALSUTRA / 7.87G",
    images: [
      {
        src: "/images/pieces/mangalsutra-kalash-tassel-drop-8g-18in.jpg",
        alt: "The Soubhagya Kalash & Tassel 22K Gold Mangalsutra (18\")"
      }
    ]
  },
  {
    slug: "mathapatti-sp59-1185",
    name: "The Rajkumari Polki Borla Bridal Mathapatti",
    collections: [
      "matha-patti-tikka",
      "kundan-polki",
      "bridal"
    ],
    description: "Authentic Rajasthani 22K gold bridal Mathapatti anchored by an exquisite spherical Borla studded with syndicate polki and a vivid emerald teardrop, complemented by articulated headband wings of alternating ruby baguettes and polki kundan drops.",
    detailing: "Traditional Rajasthani Borla, Pear Emerald Drop & Square Ruby Stations",
    purity: "22K, BIS 916 hallmarked",
    weight: "26.19 g",
    reference: "SP-59 / 1185",
    images: [
      {
        src: "/images/pieces/mathapatti-sp59-1185.jpg",
        alt: "The Rajkumari Polki Borla Bridal Mathapatti"
      }
    ]
  },
  {
    slug: "kada-jaali-enamel-pair",
    name: "The Royal Jaali & Heritage Enamel Temple Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "As featured in our Heritage Masterpiece campaign: An imperial pair of broad 22K hallmarked gold architectural temple kadas. Engineered with alternating rectangular articulated segments showcasing bezel-set sculpted gold medallions, intricate heritage jaali filigree, multi-colored pastel enamel mosaic patterns, and high-relief chiseled floral rosettes.",
    detailing: "Bezel-Set Faceted Gold Stations, Multi-Colored Heritage Jaali Enamel & Laser Chiseled Rosettes",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-KADA / JAALI-GOLD",
    images: [
      {
        src: "/images/pieces/kada-jaali-enamel-pair.jpg",
        alt: "The Royal Jaali & Heritage Enamel Temple Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-jaali-enamel-pair-full.jpg",
        alt: "The Royal Jaali & Heritage Enamel Temple Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-twin-gaja-rani-haar",
    name: "The Mayura & Twin Gajaraj Royal Pearl Rani Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "An imperial royal bridal Rani Haar handcrafted in pure 22K hallmarked gold, featuring multi-layered woven pearl strands interspersed with floral Meenakari plaques, suspending a massive ceremonial temple pendant depicting twin royal elephants in arched relief, a central ruby-emerald chakra, and fluted green melon bead tassels. Accompanied by grand matching chandelier earrings.",
    detailing: "Multi-Strand Basra Seed Pearls, Twin Sculpted Elephants, Floral Chakra Medallion, Carved Green Melon Beads & Rubies",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-RH / TWIN-GAJA",
    images: [
      {
        src: "/images/pieces/necklace-rani-haar-twin-gaja.jpg",
        alt: "The Mayura & Twin Gajaraj Royal Pearl Rani Haar Suite"
      }
    ]
  },
  {
    slug: "kada-dual-rail-deco-pair",
    name: "The Art-Deco Dual-Rail Enamel & Sculpted 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Contemporary Art Deco inspired pair of 22K pure hallmarked gold designer kadas. Engineered with an architectural dual-rail contour: one half featuring alternating high-polish and frosted rhodium stripes with black enamel chevrons, opposite an offset rail of continuous bezel-set faceted gold stations and pastel turquoise rosette enamel blocks.",
    detailing: "Rhodium Textured Stripes, Diagonal Enamel Chevron, Mirror-Cut Gold Stations & Enamel Rosettes",
    purity: "22K, BIS 916 hallmarked",
    reference: "DECO-KADA / DUAL-RAIL",
    images: [
      {
        src: "/images/pieces/kada-dual-rail-deco-pair.jpg",
        alt: "The Art-Deco Dual-Rail Enamel & Sculpted 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-dual-rail-deco-pair-full.jpg",
        alt: "The Art-Deco Dual-Rail Enamel & Sculpted 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-faceted-curb-27g-20in",
    name: "The Imperial Faceted Italian Curb 22K Gold Chain (20.5\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Refined 27.17-gram 22K BIS 916 hallmarked solid gold Italian curb neck chain tailored to a sleek 20.5-inch collar fit. Sculpted with crisply bevelled, mirror-faceted flat curb links that capture light along every angle, completed with a ribbed push-lock box clasp.",
    detailing: "Bevelled Faceted Flat Curb Links & Ribbed Push-Lock Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "27.17 g",
    length: "20.5 inches",
    reference: "SOVEREIGN-CHAIN / 27.17G",
    images: [
      {
        src: "/images/pieces/chain-faceted-curb-27g-20in.jpg",
        alt: "The Imperial Faceted Italian Curb 22K Gold Chain (20.5\")"
      }
    ]
  },
  {
    slug: "hathphool-sp24-901",
    name: "The Chandrika Royal Jadau Kundan Hathphool",
    collections: [
      "hathphool",
      "kundan-polki",
      "bridal"
    ],
    description: "Imperial Rajasthani bridal Jadau Hathphool handcrafted in pure 22K gold, featuring an intricate floral wristlet, crescent moon (chand) link with ruby border, and an emerald-studded polki bloom ring.",
    detailing: "Uncut Syndicate Polki, Ruby Border & Emerald Centerpiece",
    purity: "22K, BIS 916 hallmarked",
    weight: "19.72 g",
    reference: "SP-24 / 901",
    images: [
      {
        src: "/images/pieces/hathphool-sp24-901.jpg",
        alt: "The Chandrika Royal Jadau Kundan Hathphool"
      }
    ]
  },
  {
    slug: "necklace-kamal-gajaraj-hasli-76",
    name: "The Padmakshi Kamal & Gajaraj Antique Temple Choker Suite",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "A majestic 22K antique gold bridal choker suite showcasing exquisite Rajasthani craftsmanship: an upper central plaque with a pink and white Meenakari lotus flanked by twin sculpted royal elephants, resting on a grand jaali-filigree hasli medallion with radiating ruby sunburst chakra and cascading multi-tier gold melon bead drops. Accompanied by matching antique temple chakra earrings.",
    detailing: "Pink Meenakari Lotus (Kamal), Sculpted Elephants, Ruby Halos, Polki Drops & Cascading Gold Ghungroos",
    purity: "22K, BIS 916 hallmarked",
    reference: "DESIGN-76 / KAMAL-GAJA",
    images: [
      {
        src: "/images/pieces/necklace-kamal-gajaraj-hasli-76.jpg",
        alt: "The Padmakshi Kamal & Gajaraj Antique Temple Choker Suite"
      },
      {
        src: "/images/pieces/necklace-kamal-gajaraj-hasli-76-full.jpg",
        alt: "The Padmakshi Kamal & Gajaraj Antique Temple Choker Suite, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "bracelet-leopard-tiger-chain-10g",
    name: "The Sovereign Spotted Leopard & Tiger Head 22K Gold Bracelets",
    collections: [
      "mens"
    ],
    description: "Refined everyday-luxury 22K pure hallmarked solid gold men's chain bracelets showcasing crisp braided wheat links and confronting sculpted wildcat centerpieces—available in twin spotted leopard heads with glossy black enamel rosettes (9.68g) and twin striped tiger heads with dramatic enamel tiger markings (10.29g).",
    detailing: "3D Sculpted Spotted Leopard & Striped Tiger Heads, Black Meenakari Enamel & Interlocking Ring Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "Leopard: 9.68 g, Tiger: 10.29 g",
    reference: "EF-LION-CHAIN / LEOPARD-TIGER",
    images: [
      {
        src: "/images/pieces/bracelet-leopard-tiger-chain-10g.jpg",
        alt: "The Sovereign Spotted Leopard & Tiger Head 22K Gold Bracelets"
      }
    ]
  },
  {
    slug: "mangalsutra-fluted-droplet-6g-18in",
    name: "The Pavitra Fluted Droplet 22K Gold Mangalsutra (18\")",
    collections: [
      "mangalsutras"
    ],
    description: "Sleek and timeless 18-inch 22K BIS 916 hallmarked solid gold mangalsutra (6.07g net gold). Strung with delicate sacred black spinel beads spaced along an Italian-style gold link chain, centered with a polished fluted droplet bead pendant designed for refined everyday grace.",
    detailing: "Sacred Black Spinel Beads & Fluted Mirror-Faceted Gold Droplet Charm",
    purity: "22K, BIS 916 hallmarked",
    weight: "6.07 g",
    length: "18 inches",
    reference: "MANGALSUTRA / 6.07G",
    images: [
      {
        src: "/images/pieces/mangalsutra-fluted-droplet-6g-18in.jpg",
        alt: "The Pavitra Fluted Droplet 22K Gold Mangalsutra (18\")"
      }
    ]
  },
  {
    slug: "mathapatti-r60-1143",
    name: "The Suryakanti Polki Borla Bridal Mathapatti",
    collections: [
      "matha-patti-tikka",
      "kundan-polki",
      "bridal"
    ],
    description: "Classic 22K gold bridal Mathapatti featuring a sunburst radiating fan Borla with alternating ruby and uncut polki segments around a central gold dome, highlighted by a dangling teardrop emerald and flanked by square ruby and polki drop headband chains.",
    detailing: "Sunburst Radiating Polki Borla, Teardrop Emerald & Square Ruby Headband",
    purity: "22K, BIS 916 hallmarked",
    weight: "27.35 g",
    reference: "R-60 / 1143",
    images: [
      {
        src: "/images/pieces/mathapatti-r60-1143.jpg",
        alt: "The Suryakanti Polki Borla Bridal Mathapatti"
      }
    ]
  },
  {
    slug: "kada-geometric-bypass-ruby-pair",
    name: "The Avant-Garde Geometric Bypass Ruby & 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "A striking pair of modern 22K hallmarked gold geometric crossover bypass kadas. Featuring razor-sharp architectural bevels lined with gleaming laser-cut gold borders, terminating in sculpted gold blocks with vivid emerald-cut ruby centerpieces, complemented by laser-etched scallop wave textures and turquoise enamel inlays.",
    detailing: "Emerald-Cut Natural Rubies, Mirror-Cut Gold Borders, Scallop Laser Relief & Turquoise Enamel",
    purity: "22K, BIS 916 hallmarked",
    reference: "AVANT-GARDE / BYPASS-RUBY",
    images: [
      {
        src: "/images/pieces/kada-geometric-bypass-ruby-pair.jpg",
        alt: "The Avant-Garde Geometric Bypass Ruby & 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-geometric-bypass-ruby-pair-full.jpg",
        alt: "The Avant-Garde Geometric Bypass Ruby & 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-meenakari-dholna-haar",
    name: "The Nilambari Royal Meenakari Dholna & Emerald Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "An imperial Rajasthani dual-tier 22K pure gold bridal necklace suite. Features an inner collar of gold beads with keri (mango) stations and pear drop, paired with an outer long Haar of green Meenakari floral Dholna barrel beads and a monumental architectural temple pendant adorned with royal blue Meenakari, uncut syndicate polki, and cascading natural emerald bead tassels. Includes matching blue-enamel chandelier earrings.",
    detailing: "Royal Blue & Green Meenakari Dholna Beads, Mango Keri Stations, Emerald Teardrops & Pearls",
    purity: "22K, BIS 916 hallmarked",
    reference: "ROYAL-MEENA / DHOLNA-HAAR",
    images: [
      {
        src: "/images/pieces/necklace-meenakari-dholna-haar.jpg",
        alt: "The Nilambari Royal Meenakari Dholna & Emerald Haar Suite"
      },
      {
        src: "/images/pieces/necklace-meenakari-dholna-haar-full.jpg",
        alt: "The Nilambari Royal Meenakari Dholna & Emerald Haar Suite, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "kada-fluted-groove-turquoise-pair",
    name: "The Art-Deco Fluted Groove & Turquoise Enamel 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "An architectural pair of 22K pure hallmarked gold designer kadas. Constructed with precision-engineered articulated link segments: one section showcases a raised horizontal fluted gold core framed in double mirror-cut gold borders, connected via engraved floral lotus junction plaques to a pastel turquoise and ivory geometric chevron enamel panel.",
    detailing: "Horizontal Fluted Gold Grooves, Double Mirror-Cut Gold Rails, Turquoise Chevron Enamel & Engraved Lotus Rosettes",
    purity: "22K, BIS 916 hallmarked",
    reference: "DECO-KADA / FLUTED-TURQUOISE",
    images: [
      {
        src: "/images/pieces/kada-fluted-groove-turquoise-pair.jpg",
        alt: "The Art-Deco Fluted Groove & Turquoise Enamel 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-fluted-groove-turquoise-pair-full.jpg",
        alt: "The Art-Deco Fluted Groove & Turquoise Enamel 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-royal-flat-cuban-42g-22in",
    name: "The Maharaja Heavy Flat-Link Cuban 22K Gold Chain (22.5\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Regal 42.47-gram heavyweight 22K BIS 916 hallmarked solid gold flat-link Cuban neck chain crafted in a generous 22.5-inch length. Built with broad, smooth-draping mirror-finished flat curb links and a reinforced fluted push-lock box clasp for bold, statement-making luxury.",
    detailing: "Broad Mirror-Polished Flat Cuban Links & Reinforced Fluted Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "42.47 g",
    length: "22.5 inches",
    reference: "SOVEREIGN-CHAIN / 42.47G",
    images: [
      {
        src: "/images/pieces/chain-royal-flat-cuban-42g-22in.jpg",
        alt: "The Maharaja Heavy Flat-Link Cuban 22K Gold Chain (22.5\")"
      }
    ]
  },
  {
    slug: "hathphool-sp24-868",
    name: "The Gulabi Noor Carved Rose Gold Hathphool",
    collections: [
      "hathphool",
      "bridal"
    ],
    description: "Exquisite 22K pure hallmarked gold bridal Hathphool featuring an intricately sculpted blooming rose centerpiece framed in white meenakari enamel and emerald-green stones, paired with a tapered spearhead ruby station chain and a matching carved rose ring.",
    detailing: "Carved Rose Relief, Flanking Emeralds & Ruby Stations",
    purity: "22K, BIS 916 hallmarked",
    weight: "23.63 g",
    reference: "SP-24 / 868",
    images: [
      {
        src: "/images/pieces/hathphool-sp24-868.jpg",
        alt: "The Gulabi Noor Carved Rose Gold Hathphool"
      }
    ]
  },
  {
    slug: "necklace-mayur-grand-trousseau-combo",
    name: "The Imperial Rajwada Double Trousseau Hasli & Rani Haar Suite",
    collections: [
      "haar-chokers",
      "kundan-polki",
      "bridal"
    ],
    description: "The ultimate Rajasthani royal bridal ensemble combining two monumental creations: the Padmakshi Model 76 Hasli Choker featuring a pink lotus and sculpted elephants, layered with the magnificent Mayur Royal Temple Rani Haar showcasing twin peacock reliefs, sunburst chakras, and five suspended peacock medallions with rich ghungroo tassels.",
    detailing: "Model 76 Kamal Choker, Mayur Peacock Relief, Sunburst Chakras, Polki & Gold Ghungroos",
    purity: "22K, BIS 916 hallmarked",
    reference: "TROUSSEAU-COMBO / 76-MAYUR",
    images: [
      {
        src: "/images/pieces/necklace-mayur-grand-trousseau-combo.jpg",
        alt: "The Imperial Rajwada Double Trousseau Hasli & Rani Haar Suite"
      },
      {
        src: "/images/pieces/necklace-mayur-grand-trousseau-combo-full.jpg",
        alt: "The Imperial Rajwada Double Trousseau Hasli & Rani Haar Suite, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "bracelet-trio-panther-leopard-lion-11g",
    name: "The Sovereign Wildcat Trio — Panther, Leopard & Lion 22K Gold Bracelets",
    collections: [
      "mens"
    ],
    description: "A curated trio of sleek 22K BIS 916 hallmarked solid gold men's braided wheat-chain bracelets, each crowned with twin confronting sculpted wildcat heads gripping a solid gold ring—choose from streamlined panther (12.08g), black-enamel spotted leopard (11.51g), or intricately maned lion (11.03g).",
    detailing: "3D Sculpted Panther, Spotted Leopard & Maned Lion Heads with Black Meenakari & Ruby Eye Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "12.08 g, 11.51 g, 11.03 g",
    reference: "EF-LION-CHAIN / TRIO-11G",
    images: [
      {
        src: "/images/pieces/bracelet-trio-panther-leopard-lion-11g.jpg",
        alt: "The Sovereign Wildcat Trio — Panther, Leopard & Lion 22K Gold Bracelets"
      }
    ]
  },
  {
    slug: "mangalsutra-filigree-paisley-station-6g-18in",
    name: "The Mangalya Filigree Paisley-Station 22K Gold Mangalsutra (18\")",
    collections: [
      "mangalsutras"
    ],
    description: "Intricate 18-inch 22K BIS 916 hallmarked solid gold mangalsutra (6.05g net gold). Styled with continuous black spinel beading punctuated by pierced filigree paisley motif stations, culminating in a delicate V-yoke with a fluted bell pendant accented with black bead fringe.",
    detailing: "Sacred Black Spinel Beads, Pierced Paisley Stations & Tassel Bell Finial",
    purity: "22K, BIS 916 hallmarked",
    weight: "6.05 g",
    length: "18 inches",
    reference: "MANGALSUTRA / 6.05G",
    images: [
      {
        src: "/images/pieces/mangalsutra-filigree-paisley-station-6g-18in.jpg",
        alt: "The Mangalya Filigree Paisley-Station 22K Gold Mangalsutra (18\")"
      }
    ]
  },
  {
    slug: "mathapatti-sp71-1071",
    name: "The Maharani Meenakari Borla Chandelier Mathapatti",
    collections: [
      "matha-patti-tikka",
      "bridal"
    ],
    description: "Grand Rajasthani royal bridal Mathapatti crafted in pure 22K gold, showcasing an intricate floral Meenakari spherical Borla with a suspended lower chandelier floret medallion and emerald teardrop, framed by dual-tone emerald and ruby drop headband chains.",
    detailing: "Floral Meenakari Borla, Hanging Chandelier Floret, Emerald Teardrops & Dual-Color Ruby-Emerald Bands",
    purity: "22K, BIS 916 hallmarked",
    weight: "33.83 g",
    reference: "SP-71 / 1071",
    images: [
      {
        src: "/images/pieces/mathapatti-sp71-1071.jpg",
        alt: "The Maharani Meenakari Borla Chandelier Mathapatti"
      }
    ]
  },
  {
    slug: "kada-geometric-rhodium-pair",
    name: "The Imperial Geometric & Frosted Rhodium 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "A majestic pair of 22K hallmarked gold haute joaillerie kadas. Centered with prominent square bezel-set gold center plaques framed in heavy 22K gold bezels, alternating with hexagonal frosted white rhodium and yellow gold contrast panels, laser-engraved jaali lattice textures, and delicate blush-pink floral Meenakari plaques.",
    detailing: "Square Mirror-Cut Gold Center Plaques, Frosted Rhodium Stripes, Lattice Jaali & Blush Floral Enamel",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-KADA / ROYAL-RHODIUM",
    images: [
      {
        src: "/images/pieces/kada-geometric-rhodium-pair.jpg",
        alt: "The Imperial Geometric & Frosted Rhodium 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-geometric-rhodium-pair-full.jpg",
        alt: "The Imperial Geometric & Frosted Rhodium 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-jadeite-gaja-rani-haar",
    name: "The Rajmata Carved Jadeite & Pearl Rani Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "An imperial Rajasthani heirloom Rani Haar in 22K hallmarked gold, showcasing cascading strands of micro-woven pearls linked by Meenakari plaques. The centerpiece features twin sculpted royal elephants above a luminous carved jadeite quartz plaque inlaid with teardrop gold filigree, supported by a rich green Meenakari lotus crescent and suspended gold ghungroos. Paired with matching chandelier earrings.",
    detailing: "Carved Translucent Jadeite Quartz, Twin Gajaraj Crest, Green Meenakari Lotus, Woven Seed Pearls & Gold Ghungroos",
    purity: "22K, BIS 916 hallmarked",
    reference: "HERITAGE-RH / JADE-GAJA",
    images: [
      {
        src: "/images/pieces/necklace-rani-haar-jadeite-gaja.jpg",
        alt: "The Rajmata Carved Jadeite & Pearl Rani Haar Suite"
      },
      {
        src: "/images/pieces/necklace-rani-haar-jadeite-gaja-full.jpg",
        alt: "The Rajmata Carved Jadeite & Pearl Rani Haar Suite, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "kada-geometric-facet-wave-pair",
    name: "The Prism Facet & Wave Laser-Relief 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "A sleek pair of modern 22K hallmarked gold designer kadas exhibiting avant-garde geometric architectural styling. Features multi-faceted beveled gold planes contrasting mirror polish with frosted satin finishes, lined with a continuous outer track of laser-cut shimmering gold and inset with black laser-etched scallop wave lattice panels.",
    detailing: "Angular Mirror Facets, Brushed Satin Triangles, Continuous Laser-Cut Gold Rail & Scallop Waves",
    purity: "22K, BIS 916 hallmarked",
    reference: "MODERN-KADA / FACET-WAVE",
    images: [
      {
        src: "/images/pieces/kada-geometric-facet-wave-pair.jpg",
        alt: "The Prism Facet & Wave Laser-Relief 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-geometric-facet-wave-pair-full.jpg",
        alt: "The Prism Facet & Wave Laser-Relief 22K Gold Kada Pair, full view",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-imperial-filigree-59g-22in",
    name: "The Imperial Filigree & Pyramid-Stud 22K Gold Royal Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Opulent 59.00-gram handcrafted 22K BIS 916 hallmarked solid gold royal Nawabi neck chain in a regal 22-inch drape. Intricate cylindrical hexagonal floral jaali filigree sleeves alternate with densely woven, faceted pyramid-studded gold link clusters and sculpted hinged joints for commanding heirloom gravitas.",
    detailing: "Hexagonal Jaali Filigree Barrels, Faceted Pyramid-Stud Beads & Articulated Links",
    purity: "22K, BIS 916 hallmarked",
    weight: "59.00 g",
    length: "22 inches",
    reference: "ROYAL-NAWABI / 59.00G",
    images: [
      {
        src: "/images/pieces/chain-imperial-filigree-59g-22in.jpg",
        alt: "The Imperial Filigree & Pyramid-Stud 22K Gold Royal Chain (22\")"
      }
    ]
  },
  {
    slug: "hathphool-sp19-935",
    name: "The Mayura Y-Harness Gold Bridal Hathphool",
    collections: [
      "hathphool",
      "bridal"
    ],
    description: "A majestic 22K pure gold bridal Hathphool featuring an ornate rectangular ruby cartouche bordered in blush-pink Meenakari enamel, descending into a dual-strand Y-harness with ruby stations, an emerald floral medallion, and a matching enamel bloom ring.",
    detailing: "Ruby Cushion Centerpiece, Emerald Medallion & Soft Pink Meenakari Enamel",
    purity: "22K, BIS 916 hallmarked",
    weight: "20.81 g",
    reference: "SP-19 / 935",
    images: [
      {
        src: "/images/pieces/hathphool-sp19-935.jpg",
        alt: "The Mayura Y-Harness Gold Bridal Hathphool"
      }
    ]
  },
  {
    slug: "necklace-hasli-choker-model-61",
    name: "The Chandramukhi Polki & Filigree Hasli Choker Suite",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "An opulent 22K antique gold bridal choker set of extraordinary finesse. Anchored by heavy box-link collar rails and multi-tiered circular polki medallions, the monumental openwork filigree hasli centerpiece features a calibrated ruby crescent and a 7-stone uncut syndicate polki flower cluster, fringed with romantic heart-shaped gold lace drops and melon beads. Complete with matching chandelier earrings.",
    detailing: "Syndicate Polki Flower Cluster, Ruby Crescent Band, Openwork Jaali Filigree & Heart Lace Drops",
    purity: "22K, BIS 916 hallmarked",
    reference: "DESIGN-61 / FILIGREE-HASLI",
    images: [
      {
        src: "/images/pieces/necklace-hasli-choker-model-61.jpg",
        alt: "The Chandramukhi Polki & Filigree Hasli Choker Suite"
      }
    ]
  },
  {
    slug: "bracelet-royal-lion-tiger-heavy-31g",
    name: "The Maharaja Heavy Lion & Elongated Royal Tiger 22K Gold Bracelets",
    collections: [
      "mens"
    ],
    description: "Statement heavyweight 22K hallmarked solid gold men's bracelets engineered for commanding wrist presence. Features our heavy foxtail-weave double lion-head bracelet (31.41g) alongside our elongated sculpted Bengal tiger-head heavy link bracelet (22.45g), finished in glossy hand-painted black enamel stripes and vivid crimson eyes.",
    detailing: "Heavy 3D Sculpted Lion & Elongated Striped Tiger Heads, Deep Crimson Eyes & Black Enamel Stripes",
    purity: "22K, BIS 916 hallmarked",
    weight: "Lion: 31.41 g, Tiger: 22.45 g",
    reference: "EF-LION-CHAIN / ROYAL-31G",
    images: [
      {
        src: "/images/pieces/bracelet-royal-lion-tiger-heavy-31g.jpg",
        alt: "The Maharaja Heavy Lion & Elongated Royal Tiger 22K Gold Bracelets"
      }
    ]
  },
  {
    slug: "mangalsutra-kalash-pipe-tassel-10g-18in",
    name: "The Shringara Fluted Kalash & Pipe 22K Gold Mangalsutra (18\")",
    collections: [
      "mangalsutras"
    ],
    description: "Substantial 18-inch 22K BIS 916 hallmarked solid gold mangalsutra (10.20g net gold). Meticulously strung with elongated fluted gold pipe beads and sacred black spinel beads leading down to a floral rosette finial and a fluted spherical pendant with triple gold tassel drops.",
    detailing: "Sacred Black Spinel Beads, Fluted Gold Pipes, Floral Finial & Tassel Drop",
    purity: "22K, BIS 916 hallmarked",
    weight: "10.20 g",
    length: "18 inches",
    reference: "MANGALSUTRA / 10.20G",
    images: [
      {
        src: "/images/pieces/mangalsutra-kalash-pipe-tassel-10g-18in.jpg",
        alt: "The Shringara Fluted Kalash & Pipe 22K Gold Mangalsutra (18\")"
      }
    ]
  },
  {
    slug: "maangtikka-r18-1114",
    name: "The Suryamukhi Polki & Ruby Bridal Maang Tikka",
    collections: [
      "matha-patti-tikka",
      "kundan-polki",
      "bridal"
    ],
    description: "An artisan 22K hallmarked pure gold bridal Maang Tikka featuring an exquisite blooming sunburst floral medallion with radiating uncut polki petals, centered with a rich ruby dome and completed with a teardrop emerald-accented drop.",
    detailing: "Sunburst Radiating Petal Polki, Central Ruby Dome & Teardrop Emerald Drop",
    purity: "22K, BIS 916 hallmarked",
    weight: "9.89 g",
    reference: "R-18 / 1114",
    images: [
      {
        src: "/images/pieces/maangtikka-r18-1114.jpg",
        alt: "The Suryamukhi Polki & Ruby Bridal Maang Tikka"
      }
    ]
  },
  {
    slug: "kada-faceted-floret-finial-pair-53g",
    name: "The Maharaja Serrated Facet & Kundan Finial 22K Gold Kada Pair",
    collections: [
      "kadas-bangles",
      "kundan-polki"
    ],
    description: "Stately 53.25-gram pair of 22K BIS 916 hallmarked solid antique gold statement kadas engineered with precision screw-hinge lock clasps. Features densely serrated multi-faceted pyramid gold discs along the full circumference, culminating in sculpted bulbous melon-cut finial heads encrusted with syndicate polki kundan and cabochon rubies.",
    detailing: "Serrated Pyramid Mirror-Facets, Sculpted Bulbous Finials, Polki Kundan & Ruby Cabochons",
    purity: "22K, BIS 916 hallmarked",
    weight: "53.25 g",
    reference: "ANTIQUE-KADA / 53.25G",
    images: [
      {
        src: "/images/pieces/kada-faceted-floret-finial-pair-53g.jpg",
        alt: "The Maharaja Serrated Facet & Kundan Finial 22K Gold Kada Pair"
      }
    ]
  },
  {
    slug: "necklace-gajaraj-temple-bct2963-haar",
    name: "The Gajaraj Heritage Temple Gold & Green Meenakari Rani Haar Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "Authentic Rajasthani 22K temple gold bridal Rani Haar suite (Artisan Code: BCT-2963). Constructed with woven seed pearls (Khakha Chatai), articulated gold plaques bearing sculpted royal elephants over translucent emerald-green enamel, and a massive ceremonial arch pavilion pendant with a central golden elephant and gold ghungroo fringe. Accompanied by matching temple elephant earrings.",
    detailing: "Sculpted Royal Elephants (Gajaraj), Emerald-Green Enamel Panels, Khakha Chatai Woven Pearls & Rubies",
    purity: "22K, BIS 916 hallmarked",
    weight: "28.03 g",
    reference: "BCT-2963 / GAJARAJ-TEMPLE",
    images: [
      {
        src: "/images/pieces/necklace-gajaraj-temple-bct2963-haar.jpg",
        alt: "The Gajaraj Heritage Temple Gold & Green Meenakari Rani Haar Suite"
      }
    ]
  },
  {
    slug: "kada-royal-gokhru-cluster-bead-pair",
    name: "The Sovereign Gokhru Granular Cluster-Bead 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Timeless Rajasthani & Gujarati heritage 22K hallmarked solid gold Gokhru kada pair. Showcases continuous radiating clusters of micro-faceted gold beads sculpted onto a sturdy solid gold core, producing an iconic studded silhouette celebrated across generations.",
    detailing: "Solid 22K Gold Handcrafted Gokhru Clusters & Micro-Beaded Granulation",
    purity: "22K, BIS 916 hallmarked",
    weight: "48.60 g",
    reference: "HERITAGE-GOKHRU / CLUSTER-BEAD",
    images: [
      {
        src: "/images/pieces/kada-royal-gokhru-cluster-bead-pair.jpg",
        alt: "The Sovereign Gokhru Granular Cluster-Bead 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-royal-gokhru-cluster-bead-pair-angle.jpg",
        alt: "The Sovereign Gokhru Granular Cluster-Bead 22K Gold Kada Pair, second angle",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-greek-key-scroll-53g-22in",
    name: "The Sovereign Greek-Key & Scrollwork 22K Gold Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Architectural 53.00-gram 22K BIS 916 hallmarked solid gold statement chain crafted in a bold 22-inch silhouette. Combines precision-carved Greek-key meander barrel cylinders, linear ribbed bar connectors, and sculptural woven scrollwork clusters with mirror-faceted pyramid edges.",
    detailing: "Greek-Key Meander Barrels, Paisley Scrollwork Beads & Ribbed Bar Joints",
    purity: "22K, BIS 916 hallmarked",
    weight: "53.00 g",
    length: "22 inches",
    reference: "ROYAL-NAWABI / 53.00G",
    images: [
      {
        src: "/images/pieces/chain-greek-key-scroll-53g-22in.jpg",
        alt: "The Sovereign Greek-Key & Scrollwork 22K Gold Chain (22\")"
      }
    ]
  },
  {
    slug: "hathphool-sp17-932",
    name: "The Royal Kalka Paisley Meenakari Hathphool",
    collections: [
      "hathphool",
      "kundan-polki",
      "bridal"
    ],
    description: "Imperial Rajasthani 22K hallmarked gold Hathphool showcasing a traditional sculpted Kalka (paisley/peacock) wrist motif with delicate white enamel feathering, connected via rhombus-cut polki stations to an antique sunburst ring encircled by natural rubies.",
    detailing: "White Meenakari Paisley Wing, Syndicate Polki & Ruby Studded Sunburst Ring",
    purity: "22K, BIS 916 hallmarked",
    weight: "18.80 g",
    reference: "SP-17 / 932",
    images: [
      {
        src: "/images/pieces/hathphool-sp17-932.jpg",
        alt: "The Royal Kalka Paisley Meenakari Hathphool"
      }
    ]
  },
  {
    slug: "necklace-gajaraj-teardrop-jadau-68g",
    name: "The Gaja Rajwada Elephant & Floral Kundan Antique Necklace Set",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "Majestic 68.25-gram 22K BIS 916 hallmarked antique temple gold choker necklace suite with matching royal chandelier earrings. Features twin sculpted Gajaraj (elephant) motifs supporting an ornamental cylindrical barrel, suspending a teardrop moss-green gemstone plaque inlaid with an exquisite floral syndicate polki kundan bloom framed by radiant pink rubies and cascading melon-seed gold drops.",
    detailing: "Carved Elephant Gajaraj Motifs, Teardrop Jadeite Plaque, Polki Kundan Flower & Cabochon Rubies",
    purity: "22K, BIS 916 hallmarked",
    weight: "68.25 g",
    reference: "TEMPLE-SUITE / 68.25G",
    images: [
      {
        src: "/images/pieces/necklace-gajaraj-teardrop-jadau-68g.jpg",
        alt: "The Gaja Rajwada Elephant & Floral Kundan Antique Necklace Set"
      }
    ]
  },
  {
    slug: "bracelet-cuban-curb-20g",
    name: "The Sovereign Heavy 22K Gold Miami Cuban Curb Bracelet (8.5\")",
    collections: [
      "mens"
    ],
    description: "Bold 20.17-gram solid 22K BIS 916 hallmarked gold Miami Cuban curb link bracelet (8.5-inch length). Crafted with thick, mirror-polished interlocking bevelled links and secured with a heavy fluted push-button box clasp for enduring everyday royal luxury.",
    detailing: "Solid Interlocking Miami Cuban Curb Links & Fluted Push-Lock Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "20.17 g",
    length: "8.5 inches",
    reference: "SOVEREIGN-CUBAN / 20.17G",
    images: [
      {
        src: "/images/pieces/bracelet-cuban-curb-20g.jpg",
        alt: "The Sovereign Heavy 22K Gold Miami Cuban Curb Bracelet (8.5\")"
      }
    ]
  },
  {
    slug: "mangalsutra-triple-bell-tassel-8g-18in",
    name: "The Kalyani Triple-Bell Tassel 22K Gold Mangalsutra (18\")",
    collections: [
      "mangalsutras"
    ],
    description: "Ornate 18-inch 22K BIS 916 hallmarked solid gold mangalsutra (8.45g net gold). Features a lustrous gold link chain converging into a black-beaded V-drop, embellished with multi-tier triple floral gold bell tassels fringed with dangling black spinel beads for auspicious celebration.",
    detailing: "Sacred Black Spinel Beads, Pierced Yoke & Triple Ghungroo Bell Tassels",
    purity: "22K, BIS 916 hallmarked",
    weight: "8.45 g",
    length: "18 inches",
    reference: "MANGALSUTRA / 8.45G",
    images: [
      {
        src: "/images/pieces/mangalsutra-triple-bell-tassel-8g-18in.jpg",
        alt: "The Kalyani Triple-Bell Tassel 22K Gold Mangalsutra (18\")"
      }
    ]
  },
  {
    slug: "maangtikka-r11-1112",
    name: "The Padmakshi Meenakari & Ruby Bridal Maang Tikka",
    collections: [
      "matha-patti-tikka",
      "bridal"
    ],
    description: "Heritage Rajasthani 22K pure gold bridal Maang Tikka boasting an octagonal lotus medallion with delicate mint-green Meenakari enamel petals, crowned by a bold ruby centerpiece and a suspended polki ruby teardrop.",
    detailing: "Pastel Green Meenakari Petals, Ruby Dome Center & Teardrop Ruby Drop",
    purity: "22K, BIS 916 hallmarked",
    weight: "11.31 g",
    reference: "R-11 / 1112",
    images: [
      {
        src: "/images/pieces/maangtikka-r11-1112.jpg",
        alt: "The Padmakshi Meenakari & Ruby Bridal Maang Tikka"
      }
    ]
  },
  {
    slug: "kada-maharani-melon-floret-gem-pair",
    // Its photograph appears to belong to another company. Replace it, then delete the next line.
    hidden: true,
    name: "The Maharani Ornate Melon-Cap & Emerald Cluster 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Imperial 22K BIS 916 hallmarked solid gold openable broad kada pair. Adorned with a perimeter of alternating melon-fluted arched caps crowned with ruby cabochons and clustered granular gold spheres punctuated with emerald accents, secured with precision screw-pin hinge clasps.",
    detailing: "Melon-Carved Gold Caps, Cabochon Rubies, Emerald Accents & Cluster Bead Finials",
    purity: "22K, BIS 916 hallmarked",
    weight: "56.80 g",
    reference: "OPNABLE-KADA / FLORET-GEM-1249",
    images: [
      {
        src: "/images/pieces/kada-maharani-melon-floret-gem-pair.jpg",
        alt: "The Maharani Ornate Melon-Cap & Emerald Cluster 22K Gold Kada Pair"
      }
    ]
  },
  {
    slug: "necklace-padma-hexagon-kundan-65g",
    name: "The Padma Hexagon Kundan & Antique Gold Collar Suite",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "Regal 65.50-gram 22K BIS 916 hallmarked antique gold bridal hasli collar necklace and matching chandelier earrings. Centered around a commanding hexagonal deep-green gemstone plaque showcasing an eight-petal syndicate polki kundan lotus star accented with cabochon rubies, flanked by cascading foliate teardrop charms and a hand-braided gold torque collar.",
    detailing: "Hexagonal Jadeite Plaque, Radiant Kundan Lotus Bloom, Teardrop Foliate Charms & Pink Rubies",
    purity: "22K, BIS 916 hallmarked",
    weight: "65.50 g",
    reference: "JADAU-COLLAR / 65.50G",
    images: [
      {
        src: "/images/pieces/necklace-padma-hexagon-kundan-65g.jpg",
        alt: "The Padma Hexagon Kundan & Antique Gold Collar Suite"
      }
    ]
  },
  {
    slug: "kada-padmakshi-granulated-floret-pair-65g",
    name: "The Padmakshi Granulated Globe & Ruby-Emerald Floret 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Sublime 65.00-gram pair of 22K BIS 916 hallmarked solid gold bridal kadas. Crafted with spherical granulated micro-bead orbs alternating with royal green and red Meenakari floral floret medallions and diamond-cut spacer joints. Complete with secure heirloom screw clasp.",
    detailing: "Carved Granulated Spherical Orbs, Ruby & Emerald Meenakari Floral Medallions & Pavé Band Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "65.00 g",
    reference: "KD-65GM",
    images: [
      {
        src: "/images/pieces/kada-padmakshi-granulated-floret-pair-65g.jpg",
        alt: "The Padmakshi Granulated Globe & Ruby-Emerald Floret 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-padmakshi-granulated-floret-pair-65g-detail.jpg",
        alt: "The Padmakshi Granulated Globe & Ruby-Emerald Floret 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-nawabi-jaali-paisley-51g-22in",
    name: "The Royal Nawabi Floral Jaali & Paisley 22K Gold Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Stately 51.00-gram heavyweight 22K BIS 916 hallmarked solid gold royal Nawabi neck chain in a classic 22-inch length. Crafted with intricate scrolling floral filigree jaali barrel sleeves alternating with multi-tier clusters of embossed paisley teardrop beads and sculpted dome links for royal distinction.",
    detailing: "Floral Filigree Jaali Sleeves, Embossed Paisley Teardrop Beads & Dome Links",
    purity: "22K, BIS 916 hallmarked",
    weight: "51.00 g",
    length: "22 inches",
    reference: "ROYAL-NAWABI / 51.00G",
    images: [
      {
        src: "/images/pieces/chain-nawabi-jaali-paisley-51g-22in.jpg",
        alt: "The Royal Nawabi Floral Jaali & Paisley 22K Gold Chain (22\")"
      }
    ]
  },
  {
    slug: "necklace-mayur-kalka-antique-53g",
    name: "The Mayur Kalka Peacock & Floral Kundan Antique Necklace Set",
    collections: [
      "haar-chokers",
      "kundan-polki"
    ],
    description: "Magnificent 53.85-gram 22K BIS 916 hallmarked antique temple gold necklace suite with matching peacock chandelier earrings. Sculpted with gracefully perched twin Mayur peacocks crowning an oval jadeite plaque inlaid with syndicate polki kundan floral rosettes, surrounded by articulate foliate drop motifs, cabochon rubies, and cascading gold melon beads.",
    detailing: "Carved Mayur Peacocks, Oval Jadeite Plaque, Polki Kundan Rosette & Ruby Drops",
    purity: "22K, BIS 916 hallmarked",
    weight: "53.85 g",
    reference: "TEMPLE-SUITE / 53.85G",
    images: [
      {
        src: "/images/pieces/necklace-mayur-kalka-antique-53g.jpg",
        alt: "The Mayur Kalka Peacock & Floral Kundan Antique Necklace Set"
      }
    ]
  },
  {
    slug: "bracelet-faceted-curb-9g",
    name: "The Classic Faceted Italian Curb 22K Gold Bracelet (8\")",
    collections: [
      "mens"
    ],
    description: "Sleek, versatile 9.80-gram pure 22K BIS 916 hallmarked gold faceted Italian curb bracelet (8-inch length). Engineered with crisp light-catching flat-cut links and a streamlined ribbed box clasp for effortless daily wear and formal styling.",
    detailing: "High-Polish Faceted Flat Curb Links & Ribbed Box-Lock Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "9.80 g",
    length: "8 inches",
    reference: "SOVEREIGN-CURB / 9.80G",
    images: [
      {
        src: "/images/pieces/bracelet-faceted-curb-9g.jpg",
        alt: "The Classic Faceted Italian Curb 22K Gold Bracelet (8\")"
      }
    ]
  },
  {
    slug: "kada-rajmata-shwet-kamal-orb-pair-72g",
    name: "The Rajmata Meenakari Shwet-Kamal & Granulated Orb 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Imperial 72.00-gram pair of 22K BIS 916 hallmarked solid gold bridal kadas featuring hand-painted pure white lotus (Shwet-Kamal) motifs set into deep crimson Meenakari medallions, alternated with heavyweight micro-granulated gold orbs. Masterfully crafted in Ajmer.",
    detailing: "Pure White Lotus (Shwet-Kamal) Enamel on Imperial Crimson Ground, Fine Granulated Beads & Hinged Locking",
    purity: "22K, BIS 916 hallmarked",
    weight: "72.00 g",
    reference: "KD-72GM",
    images: [
      {
        src: "/images/pieces/kada-rajmata-shwet-kamal-orb-pair-72g.jpg",
        alt: "The Rajmata Meenakari Shwet-Kamal & Granulated Orb 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-rajmata-shwet-kamal-orb-pair-72g-detail.jpg",
        alt: "The Rajmata Meenakari Shwet-Kamal & Granulated Orb 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-gajendra-royal-pearl-haar-56g",
    name: "The Gajendra Jaali & Multi-Strand Pearl Bridal Rani Haar Suite",
    collections: [
      "haar-chokers",
      "kundan-polki",
      "bridal"
    ],
    description: "Opulent 56.50-gram 22K BIS 916 hallmarked bridal rani haar suite draped with five delicate strands of cultured Basra pearls. Adorned with detailed hand-carved Gajaraj royal elephants along the collar leads into a grand geometric jaali syndicate polki kundan central bib, fringed with hand-hammered floral gold bell clusters and matching jhumkas.",
    detailing: "5-Strand Basra Pearls, Ornate Temple Elephants, Geometric Jaali Polki Plaque & Rubies",
    purity: "22K, BIS 916 hallmarked",
    weight: "56.50 g",
    reference: "BRIDAL-HAAR / 56.50G",
    images: [
      {
        src: "/images/pieces/necklace-gajendra-royal-pearl-haar-56g.jpg",
        alt: "The Gajendra Jaali & Multi-Strand Pearl Bridal Rani Haar Suite"
      }
    ]
  },
  {
    slug: "kada-mayur-chandrika-plume-ball-pair-68g",
    name: "The Mayur Chandrika Plume & Granulated Ball 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Opulent 68.00-gram pair of 22K BIS 916 hallmarked pure gold heirloom kadas showcasing intricate Mayur Chandrika peacock plume Meenakari in vivid emerald green and royal blue, set into dense granulated gold balls with an authentic traditional gold safety chain link.",
    detailing: "Mayur Chandrika Peacock Plume Meenakari in Royal Blue & Emerald Green, Textured Granulation & Safety Chain",
    purity: "22K, BIS 916 hallmarked",
    weight: "68.00 g",
    reference: "KD-68GM",
    images: [
      {
        src: "/images/pieces/kada-mayur-chandrika-plume-ball-pair-68g.jpg",
        alt: "The Mayur Chandrika Plume & Granulated Ball 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-mayur-chandrika-plume-ball-pair-68g-detail.jpg",
        alt: "The Mayur Chandrika Plume & Granulated Ball 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-dual-tone-twisted-marquise-31g",
    name: "The Sovereign Dual-Tone Twisted Marquise 22K Gold Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Modern heavyweight 31.23-gram 22K BIS 916 hallmarked solid gold designer chain (22\"). Showcases sculpted twisting marquise-profile polished gold links interwoven with high-gloss black accent tracks, fastened with a heavy lobster claw clasp.",
    detailing: "Twisted Marquise Mirror-Cut Links & High-Gloss Black Accent Rails",
    purity: "22K, BIS 916 hallmarked",
    weight: "31.23 g",
    length: "22 inches",
    reference: "LUXE-CHAIN / DUAL-MARQUISE-31G",
    images: [
      {
        src: "/images/pieces/chain-dual-tone-twisted-marquise-31g.jpg",
        alt: "The Sovereign Dual-Tone Twisted Marquise 22K Gold Chain (22\")"
      }
    ]
  },
  {
    slug: "necklace-moti-floret-haar-62g",
    name: "The Rajyashree Pearl-Halo & Floral Medallion Antique Choker Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Regal 62.80-gram 22K BIS 916 hallmarked antique temple gold choker necklace suite with matching chandelier jhumkas. Displays an ornate double-tier collar of sculpted gold florets and green tourmaline step accents, suspending a series of concentric seed-pearl halo medallions centered with cabochon rubies and fringed by cascading gold drops.",
    detailing: "Concentric Pearl Halos, Ruby Florets, Floral Jaali Connectors & Gold Ghungroos",
    purity: "22K, BIS 916 hallmarked",
    weight: "62.80 g",
    reference: "JADAU-CHOKER / 62.80G",
    images: [
      {
        src: "/images/pieces/necklace-moti-floret-haar-62g.jpg",
        alt: "The Rajyashree Pearl-Halo & Floral Medallion Antique Choker Suite"
      }
    ]
  },
  {
    slug: "bracelet-byzantine-foxtail-lion-30g",
    name: "The Imperial Byzantine & Foxtail Double Lion-Head 22K Gold Bracelets",
    collections: [
      "mens"
    ],
    description: "Heavyweight 22K hallmarked solid gold sovereign lion-head bracelets crafted in two distinct luxury weaves: an intricate open Byzantine king-link chain with elongated ruby-eyed maned lion heads (29.51g) and a dense braided foxtail wheat chain with classic enamel-striped lion heads (30.89g).",
    detailing: "Heavy Byzantine & Foxtail Gold Weaves, Confronting Sculpted Lion Heads, Ruby & Ivory Eyes",
    purity: "22K, BIS 916 hallmarked",
    weight: "29.51 g / 30.89 g",
    reference: "EF-LION-CHAIN / BYZANTINE-30G",
    images: [
      {
        src: "/images/pieces/bracelet-byzantine-foxtail-lion-30g.jpg",
        alt: "The Imperial Byzantine & Foxtail Double Lion-Head 22K Gold Bracelets"
      }
    ]
  },
  {
    slug: "kada-shahi-manik-granulated-link-pair-50g",
    name: "The Shahi Manik Meenakari & Granulated Link 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Graceful 50.00-gram pair of 22K BIS 916 hallmarked pure gold bridal kadas. Featuring marquise-shaped crimson Manik Meenakari inlays alternating with high-relief granulated micro-bead orbs, connected by pavé spacer joints and secured with an authentic heritage gold safety chain.",
    detailing: "Marquise Crimson Manik Meenakari Motifs, Granulated Gold Beads, Fine Pavé Hinges & Safety Chain Link",
    purity: "22K, BIS 916 hallmarked",
    weight: "50.00 g",
    reference: "KD-50GM",
    images: [
      {
        src: "/images/pieces/kada-shahi-manik-granulated-link-pair-50g.jpg",
        alt: "The Shahi Manik Meenakari & Granulated Link 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-shahi-manik-granulated-link-pair-50g-detail.jpg",
        alt: "The Shahi Manik Meenakari & Granulated Link 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-chand-meenakari-antique-56g",
    name: "The Chandramukhi Meenakari Chand & Elephant Antique Necklace Set",
    collections: [
      "haar-chokers"
    ],
    description: "Magnificent 56.90-gram 22K BIS 916 hallmarked antique temple gold bridal necklace suite with matching chandelier earrings. Accented with dual-strand sculpted gold bead collars, twin royal elephants supporting a crescent chand pendant inlaid with emerald-green and crimson-red meenakari enamel, bordered with delicate polki kundan floral florets and textured gold leaf tassels.",
    detailing: "Crescent Chand Medallion, Royal Elephants, Green & Crimson Meenakari & Gold Leaf Drops",
    purity: "22K, BIS 916 hallmarked",
    weight: "56.90 g",
    reference: "TEMPLE-SUITE / 56.90G",
    images: [
      {
        src: "/images/pieces/necklace-chand-meenakari-antique-56g.jpg",
        alt: "The Chandramukhi Meenakari Chand & Elephant Antique Necklace Set"
      }
    ]
  },
  {
    slug: "kada-mayur-kalka-dual-enamel-pair-55g",
    name: "The Mayur Kalka Dual-Tone Enamel & Granulated 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Vibrant 55.00-gram pair of 22K BIS 916 hallmarked solid gold heirloom kadas. Detailed with paired emerald green and crimson ruby Kalka (paisley) Meenakari motifs set into granulated gold domes, with ribbed cylindrical screw finials and polished interior contours.",
    detailing: "Emerald Green & Crimson Ruby Kalka Paisley Meenakari, Micro-Bead Orbs & Textured Screw Finials",
    purity: "22K, BIS 916 hallmarked",
    weight: "55.00 g",
    reference: "KD-55GM",
    images: [
      {
        src: "/images/pieces/kada-mayur-kalka-dual-enamel-pair-55g.jpg",
        alt: "The Mayur Kalka Dual-Tone Enamel & Granulated 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-mayur-kalka-dual-enamel-pair-55g-detail.jpg",
        alt: "The Mayur Kalka Dual-Tone Enamel & Granulated 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-dual-tone-cylindrical-tubular-23g",
    name: "The Imperial Dual-Tone Brick & Coil Cylindrical 22K Gold Chain (21\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Avant-garde 22.59-gram 22K BIS 916 hallmarked solid gold cylindrical chain (21\"). Mastercrafted with alternating segments of warm gold interlocking brick links and shimmering diamond-cut white rhodium tubular coils, finished with an integrated cylindrical barrel clasp.",
    detailing: "Two-Tone Warm Gold Brick Cylinders & Textured Diamond-Cut White Rhodium Coils",
    purity: "22K, BIS 916 hallmarked",
    weight: "22.59 g",
    length: "21 inches",
    reference: "LUXE-CHAIN / TUBULAR-DUO-23G",
    images: [
      {
        src: "/images/pieces/chain-dual-tone-cylindrical-tubular-23g.jpg",
        alt: "The Imperial Dual-Tone Brick & Coil Cylindrical 22K Gold Chain (21\")"
      },
      {
        src: "/images/pieces/chain-dual-tone-cylindrical-tubular-23g-tag.jpg",
        alt: "The Imperial Dual-Tone Brick & Coil Cylindrical 22K Gold Chain (21\"), photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-mayur-filigree-collar-suite-31g",
    name: "The Mayur Paisley & Sunburst Filigree 22K Gold Collar Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Exquisite 31.22-gram 22K BIS 916 hallmarked pure gold bridal collar necklace suite with matching articulated earrings. Features a pierced central Mayur paisley medallion radiating with fine gold jaali work, ruby and emerald highlights, and a multi-strand curved collar adorned with spherical gold bead borders.",
    detailing: "Pierced Mayur Paisley Medallion, Concentric Sunburst Filigree, Emerald & Ruby Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "31.22 g",
    reference: "HS350 / 31.22G",
    images: [
      {
        src: "/images/pieces/necklace-mayur-filigree-collar-suite-31g.jpg",
        alt: "The Mayur Paisley & Sunburst Filigree 22K Gold Collar Suite"
      },
      {
        src: "/images/pieces/necklace-mayur-filigree-collar-suite-31g-tag.jpg",
        alt: "The Mayur Paisley & Sunburst Filigree 22K Gold Collar Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "bracelet-cuban-curb-10g-9in",
    name: "The Signature Slim 22K Gold Miami Cuban Bracelet (9\")",
    collections: [
      "mens"
    ],
    description: "Extended 9-inch length, 10.38-gram pure 22K BIS 916 hallmarked solid gold Miami Cuban curb link bracelet. Crafted with fluid mirror-polished links and a precision ribbed push-button box clasp for comfortable all-day royal wear.",
    detailing: "Tightly Interlocking Bevelled Cuban Links & Fluted Push-Lock Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "10.38 g",
    length: "9 inches",
    reference: "SOVEREIGN-CUBAN / 10.38G",
    images: [
      {
        src: "/images/pieces/bracelet-cuban-curb-10g-9in.jpg",
        alt: "The Signature Slim 22K Gold Miami Cuban Bracelet (9\")"
      }
    ]
  },
  {
    slug: "kada-sovereign-quadrant-relief-orb-pair-70g",
    name: "The Sovereign Quadrant-Relief & Granulated Orb 22K Gold Kada Pair",
    collections: [
      "kadas-bangles"
    ],
    description: "Monumental 70.00-gram pair of 22K BIS 916 hallmarked solid gold royal bridal kadas. Showcases deep crimson cross-quartered quadrant relief medallions bordered by dense clusters of spherical gold granulation and diamond-cut structural hinges. An exceptional heirloom masterpiece.",
    detailing: "Crimson Red Quartered Quadrant Relief Inset, Micro-Granulated Spherical Domes & Diamond-Cut Joints",
    purity: "22K, BIS 916 hallmarked",
    weight: "70.00 g",
    reference: "KD-70GM",
    images: [
      {
        src: "/images/pieces/kada-sovereign-quadrant-relief-orb-pair-70g.jpg",
        alt: "The Sovereign Quadrant-Relief & Granulated Orb 22K Gold Kada Pair"
      },
      {
        src: "/images/pieces/kada-sovereign-quadrant-relief-orb-pair-70g-detail.jpg",
        alt: "The Sovereign Quadrant-Relief & Granulated Orb 22K Gold Kada Pair, close detail",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-surya-chakra-collar-suite-35g",
    name: "The Padmakshi Surya Chakra & Granulated Collar 22K Gold Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Opulent 34.56-gram 22K BIS 916 hallmarked solid gold collar necklace suite with ornate matching jhumki earrings. Centered around a grand domed Surya Chakra sunburst medallion bordered with delicate granulation and gemstone accents, flowing into a graduated arched collar of repoussé gold plaques and solid bead borders.",
    detailing: "Surya Chakra Sunburst Center Medallion, Ruby-Emerald Florets & Graduated Gold Beads",
    purity: "22K, BIS 916 hallmarked",
    weight: "34.56 g",
    reference: "HS297 / 34.56G",
    images: [
      {
        src: "/images/pieces/necklace-surya-chakra-collar-suite-35g.jpg",
        alt: "The Padmakshi Surya Chakra & Granulated Collar 22K Gold Suite"
      },
      {
        src: "/images/pieces/necklace-surya-chakra-collar-suite-35g-tag.jpg",
        alt: "The Padmakshi Surya Chakra & Granulated Collar 22K Gold Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-hourglass-cushion-geometric-29g",
    name: "The Sovereign Hourglass & Cushion Pavé 22K Gold Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Distinguished 28.75-gram 22K BIS 916 hallmarked solid gold designer chain (22\"). Features sculpted fluted hourglass bar links alternating with square cushion bezel stations highlighted with diamond-cut white rhodium centers and black enamel borders, secured with a heavy lobster claw clasp.",
    detailing: "Fluted Hourglass Bar Links & Cushion-Cut Bezel Stations with Textured White Rhodium Accent Centers",
    purity: "22K, BIS 916 hallmarked",
    weight: "28.75 g",
    length: "22 inches",
    reference: "LUXE-CHAIN / HOURGLASS-29G",
    images: [
      {
        src: "/images/pieces/chain-hourglass-cushion-geometric-29g.jpg",
        alt: "The Sovereign Hourglass & Cushion Pavé 22K Gold Chain (22\")"
      }
    ]
  },
  {
    slug: "necklace-mayur-chandrika-sunburst-collar-33g",
    name: "The Mayur Chandrika & Sunburst Jaali 22K Gold Collar Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Radiant 32.97-gram 22K BIS 916 hallmarked pure gold collar necklace suite with matching articulated earrings. Features a sculpted royal peacock perched atop an ornate fluted sunburst fan medallion embellished with delicate Meenakari enamel accents, framed by a curved graduated gold bead collar.",
    detailing: "Sculpted Peacock Medallion, Fluted Sunburst Jaali Fan, Ruby & Emerald Meenakari Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "32.97 g",
    reference: "HS366 / 32.97G",
    images: [
      {
        src: "/images/pieces/necklace-mayur-chandrika-sunburst-collar-33g.jpg",
        alt: "The Mayur Chandrika & Sunburst Jaali 22K Gold Collar Suite"
      },
      {
        src: "/images/pieces/necklace-mayur-chandrika-sunburst-collar-33g-tag.jpg",
        alt: "The Mayur Chandrika & Sunburst Jaali 22K Gold Collar Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "bracelet-grand-cuban-26g-8in",
    name: "The Grand Heavyweight 22K Gold Miami Cuban Bracelet (8\")",
    collections: [
      "mens"
    ],
    description: "Commanding 26.65-gram heavyweight 22K BIS 916 hallmarked solid gold Grand Miami Cuban bracelet (8-inch length). Engineered with thick, substantial mirror-finished interlocking links and a reinforced fluted push-lock box clasp for timeless heirloom weight and presence.",
    detailing: "Broad Heavy-Gauge Solid Cuban Links & Reinforced Ribbed Box Clasp",
    purity: "22K, BIS 916 hallmarked",
    weight: "26.65 g",
    length: "8 inches",
    reference: "SOVEREIGN-CUBAN / 26.65G",
    images: [
      {
        src: "/images/pieces/bracelet-grand-cuban-26g-8in.jpg",
        alt: "The Grand Heavyweight 22K Gold Miami Cuban Bracelet (8\")"
      }
    ]
  },
  {
    slug: "necklace-rajmata-mayur-floret-dome-47g",
    name: "The Rajmata Mayur & Royal Floret Dome 22K Gold Bridal Suite",
    collections: [
      "haar-chokers",
      "bridal"
    ],
    description: "Stately 46.94-gram 22K BIS 916 hallmarked solid gold bridal collar suite with matching jhumki earrings. Showcases a grand double-tiered floral dome medallion with sculpted peacock relief and vibrant Meenakari accents, anchored by an opulent graduated arch of repoussé gold tiles and solid spherical bead rims.",
    detailing: "Double-Tiered Floral Dome Medallion, Sculpted Peacock Relief & Royal Meenakari Accents",
    purity: "22K, BIS 916 hallmarked",
    weight: "46.94 g",
    reference: "HS326 / 46.94G",
    images: [
      {
        src: "/images/pieces/necklace-rajmata-mayur-floret-dome-47g.jpg",
        alt: "The Rajmata Mayur & Royal Floret Dome 22K Gold Bridal Suite"
      },
      {
        src: "/images/pieces/necklace-rajmata-mayur-floret-dome-47g-tag.jpg",
        alt: "The Rajmata Mayur & Royal Floret Dome 22K Gold Bridal Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "chain-cross-relief-satin-bar-26g",
    name: "The Imperial Cross-Relief & Satin Bar 22K Gold Chain (22\")",
    collections: [
      "gold-chains",
      "mens"
    ],
    description: "Contemporary 26.40-gram 22K BIS 916 hallmarked solid gold men's statement chain (22\"). Crafted with elongated satin-brushed rectangular links alternating with raised cross-relief textured gold plaques bordered by black ceramic enamel inlays, finished with a sturdy lobster clasp.",
    detailing: "Satin-Brushed Rectangular Gold Bars & Sculpted Cross-Relief Accent Stations with Black Enamel",
    purity: "22K, BIS 916 hallmarked",
    weight: "26.40 g",
    length: "22 inches",
    reference: "LUXE-CHAIN / CROSS-RELIEF-26G",
    images: [
      {
        src: "/images/pieces/chain-cross-relief-satin-bar-26g.jpg",
        alt: "The Imperial Cross-Relief & Satin Bar 22K Gold Chain (22\")"
      }
    ]
  },
  {
    slug: "necklace-peacock-crest-lattice-tassel-38g",
    name: "The Imperial Peacock Crest & Lattice Tassel 22K Gold Bib Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Breathtaking 37.57-gram 22K BIS 916 hallmarked pure gold bridal bib necklace suite with matching chandelier earrings. Centered around a sculpted royal peacock crest spreading into a broad lattice filigree bib with floral Meenakari rosettes and cascading micro-mesh gold tassels.",
    detailing: "Sculpted Peacock Crest, Broad Lattice Jaali Bib, Floral Meenakari Rosettes & Cascading Micro-Mesh Tassels",
    purity: "22K, BIS 916 hallmarked",
    weight: "37.57 g",
    reference: "HS349 / 37.57G",
    images: [
      {
        src: "/images/pieces/necklace-peacock-crest-lattice-tassel-38g.jpg",
        alt: "The Imperial Peacock Crest & Lattice Tassel 22K Gold Bib Suite"
      },
      {
        src: "/images/pieces/necklace-peacock-crest-lattice-tassel-38g-tag.jpg",
        alt: "The Imperial Peacock Crest & Lattice Tassel 22K Gold Bib Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-mayur-paisley-floret-collar-suite-37g",
    name: "The Mayur Paisley & Royal Floret Crescent 22K Gold Collar Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Splendid 37.13-gram 22K BIS 916 hallmarked pure gold royal bridal collar suite featuring an ornate Mayur paisley medallion, radiating jaali sunburst arc, fine gold bead clusters, and matching chandelier drop earrings. 100% pure certified hallmarked gold crafted in Ajmer.",
    detailing: "Carved Mayur Paisley Medallion, Sunburst Filigree Crescent, Fine Granulation & Hanging Gold Bead Drops",
    purity: "22K, BIS 916 hallmarked",
    weight: "37.13 g",
    reference: "HS329 / 37.13G",
    images: [
      {
        src: "/images/pieces/necklace-mayur-paisley-floret-collar-suite-37g.jpg",
        alt: "The Mayur Paisley & Royal Floret Crescent 22K Gold Collar Suite"
      },
      {
        src: "/images/pieces/necklace-mayur-paisley-floret-collar-suite-37g-tag.jpg",
        alt: "The Mayur Paisley & Royal Floret Crescent 22K Gold Collar Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  },
  {
    slug: "necklace-padma-sunburst-rosette-collar-suite-38g",
    name: "The Padma Sunburst Rosette & Royal Crescent 22K Gold Collar Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Opulent 38.45-gram 22K BIS 916 hallmarked pure gold heritage choker collar suite with matching tiered rosette drop earrings. Showcases a grand multi-layered floral sunburst medallion flanked by royal peacock crescent bands, finished with delicate suspended gold bead bell fringe.",
    detailing: "Concentric Multi-Tier Floral Rosettes, Dual Peacock Borders, Ruby & Emerald Accents & Suspended Gold Bead Bell Fringe",
    purity: "22K, BIS 916 hallmarked",
    weight: "38.45 g",
    reference: "HS328 / 38.45G",
    images: [
      {
        src: "/images/pieces/necklace-padma-sunburst-rosette-collar-suite-38g.jpg",
        alt: "The Padma Sunburst Rosette & Royal Crescent 22K Gold Collar Suite"
      }
    ]
  },
  {
    slug: "necklace-imperial-peacock-crest-collar-suite-39g",
    name: "The Imperial Peacock Crest & Grand Sunburst 22K Gold Collar Suite",
    collections: [
      "haar-chokers"
    ],
    description: "Regal 39.27-gram 22K BIS 916 hallmarked pure gold imperial collar suite with matching sculpted peacock drop earrings. Anchored by a grand three-dimensional peacock crest embracing a radiating sunburst medallion and flanked by dual rows of embossed spherical gold beads.",
    detailing: "Sculpted High-Relief Mayur Peacock Crest, Radial Sunburst Medallion, Granulated Gold Beads & Dome Earrings",
    purity: "22K, BIS 916 hallmarked",
    weight: "39.27 g",
    reference: "HS371 / 39.27G",
    images: [
      {
        src: "/images/pieces/necklace-imperial-peacock-crest-collar-suite-39g.jpg",
        alt: "The Imperial Peacock Crest & Grand Sunburst 22K Gold Collar Suite"
      },
      {
        src: "/images/pieces/necklace-imperial-peacock-crest-collar-suite-39g-tag.jpg",
        alt: "The Imperial Peacock Crest & Grand Sunburst 22K Gold Collar Suite, photographed at the showroom",
        fit: "contain"
      }
    ]
  }
];

export const products = all.filter((p) => !p.hidden);
