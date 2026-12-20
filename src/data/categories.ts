// data/categories.ts

export type CategoryName =
  | "Necklace"
  | "Chutti"
  | "Headset"
  | "Long Haram"
  | "Bangals"
  | "Jimmiki"
  | "Mattal"
  | "Rakodi"
  | "Earrings";

export interface Category {
  key: CategoryName;
  slug: string;
  label: CategoryName;
  tagline: string;
  subtitle: string;
  image: string;
  images: string[];
  itemCount: number;
  purity: string;
  type?: "multi" | "single";
  products?: string[];
}

export const categories: Category[] = [
  {
    key: "Necklace",
    slug: "necklace",
    label: "Necklace",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Handcrafted South Indian Temple Necklaces with Burmese Kemp & Nakashi Detail",
    image: "/images/necklace/GKV03701.webp",
    images: [
      "/images/necklace/GKV03701.webp",
      "/images/necklace/GKV03703.webp",
      "/images/necklace/GKV03705.webp",
      "/images/necklace/GKV03710.webp",
      "/images/necklace/RJ_1.webp",
      "/images/necklace/RJ_2.webp",
      "/images/necklace/RJ_3.webp",
      "/images/necklace/RJ_4.webp",
      "/images/necklace/RJ_5.webp",
      "/images/necklace/RJ_6.webp",
      "/images/necklace/RJ_7.webp",
      "/images/necklace/RJ_8.webp",
      "/images/necklace/RJ_9.webp",
      "/images/necklace/RJ_10.webp",
      "/images/necklace/RJ_11.webp",
      "/images/necklace/RJ_12.webp",
      "/images/necklace/RJ_13.webp",
      "/images/necklace/RJ_14.webp",
      "/images/necklace/RJ_15.webp",
      "/images/necklace/RJ_16.webp",
      "/images/necklace/RJ_17.webp",
      "/images/necklace/RJ_18.webp",
      "/images/necklace/RJ_19.webp",
      "/images/necklace/RJ_20.webp",
      "/images/necklace/RJ_21.webp",
      "/images/necklace/RJ_22.webp",
      "/images/necklace/RJ_23.webp",
      "/images/necklace/RJ_24.webp",
      "/images/necklace/RJ_25.webp",
    ],
    itemCount: 29,
    purity: "Handcrafted Original Temple Kemp Jewellery",
    type: "single",
    products: ["Necklace"],
  },
  {
    key: "Chutti",
    slug: "chutti",
    label: "Chutti",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Traditional South Indian Temple Chutti Adorned with Burmese Kemp",
    image: "/images/chutti/temple-jewellery-4.webp",
    images: [
      "/images/chutti/temple-jewellery-4.webp",
      "/images/chutti/temple-jewellery-6.webp",
      "/images/chutti/temple-jewellery-7.webp",
      "/images/chutti/temple-jewellery-8.webp",
      "/images/chutti/temple-jewellery-9.webp",
      "/images/chutti/temple-jewellery-11.webp",
      "/images/chutti/temple-jewellery-12.webp",
      "/images/chutti/temple-jewellery-13.webp",
      "/images/chutti/temple-jewellery-14.webp",
      "/images/chutti/temple-jewellery-15.webp",
      "/images/chutti/temple-jewellery-16.webp",
      "/images/chutti/temple-jewellery-17.webp",
      "/images/chutti/temple-jewellery-18.webp",
      "/images/chutti/temple-jewellery-19.webp",
      "/images/chutti/temple-jewellery-20.webp",
      "/images/chutti/temple-jewellery-22.webp",
      "/images/chutti/temple-jewellery-23.webp",
      "/images/chutti/temple-jewellery-24.webp",
      "/images/chutti/temple-jewellery-25.webp",
    ],
    itemCount: 19,
    purity: "Handcrafted Temple Kemp Artistry",
    type: "single",
    products: ["Chutti"],
  },
  {
    key: "Headset",
    slug: "headset",
    label: "Headset",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Complete Classical Bharatanatyam & South Indian Bridal Headwear Sets",
    image: "/images/headset/001.webp",
    images: [
      "/images/headset/001.webp",
      "/images/headset/002.webp",
      "/images/headset/003.webp",
      "/images/headset/004.webp",
      "/images/headset/005.webp",
      "/images/headset/006.webp",
      "/images/headset/007.webp",
      "/images/headset/008.webp",
    ],
    itemCount: 8,
    purity: "Classical Bharatanatyam Temple Suite",
    type: "single",
    products: ["Headset"],
  },
  {
    key: "Long Haram",
    slug: "long-haram",
    label: "Long Haram",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Majestic Temple & Bridal Long Harams Hand-Carved in Nakashi",
    image: "/images/longharam/RJ_001.webp",
    images: [
      "/images/longharam/RJ_001.webp",
      "/images/longharam/RJ_002.webp",
      "/images/longharam/RJ_003.webp",
      "/images/longharam/RJ_004.webp",
      "/images/longharam/RJ_005.webp",
      "/images/longharam/RJ_006.webp",
      "/images/longharam/RJ_007.webp",
      "/images/longharam/RJ_008.webp",
      "/images/longharam/RJ_009.webp",
      "/images/longharam/RJ_010.webp",
      "/images/longharam/RJ_011.webp",
      "/images/longharam/RJ_012.webp",
      "/images/longharam/RJ_013.webp",
      "/images/longharam/RJ_014.webp",
      "/images/longharam/RJ_014a.webp",
      "/images/longharam/RJ_015.webp",
      "/images/longharam/RJ_016.webp",
      "/images/longharam/RJ-017.webp",
    ],
    itemCount: 18,
    purity: "Traditional Nakashi Temple Haram",
    type: "single",
    products: ["Long Haram"],
  },
  {
    key: "Bangals",
    slug: "bangals",
    label: "Bangals",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Heirloom Temple Bangals & Royal Cuffs with Intricate Nakashi Work",
    image: "/images/bangals/GKV03675.webp",
    images: [
      "/images/bangals/GKV03675.webp",
      "/images/bangals/GKV03676.webp",
      "/images/bangals/GKV03677.webp",
      "/images/bangals/GKV03678.webp",
      "/images/bangals/GKV03679.webp",
      "/images/bangals/GKV03683.webp",
      "/images/bangals/GKV03684.webp",
      "/images/bangals/GKV03687.webp",
      "/images/bangals/GKV03689.webp",
      "/images/bangals/GKV03690.webp",
      "/images/bangals/GKV03692.webp",
      "/images/bangals/GKV03723.webp",
      "/images/bangals/GKV03724.webp",
    ],
    itemCount: 13,
    purity: "Hand-Chased Temple Nakashi Finish",
    type: "single",
    products: ["Bangals"],
  },
  {
    key: "Jimmiki",
    slug: "jimmiki",
    label: "Jimmiki",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Iconic South Indian Bell Jimmikis with Filigree & Kemp Stones",
    image: "/images/jimmiki/GKV03731.webp",
    images: [
      "/images/jimmiki/GKV03731.webp",
      "/images/jimmiki/GKV03733.webp",
      "/images/jimmiki/GKV03734.webp",
      "/images/jimmiki/GKV03736.webp",
      "/images/jimmiki/GKV03737.webp",
    ],
    itemCount: 5,
    purity: "Heritage Temple Filigree & Kemp",
    type: "single",
    products: ["Jimmiki"],
  },
  {
    key: "Mattal",
    slug: "mattal",
    label: "Mattal",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Classical Temple Mattal Strands Crafted to Frame Bridal Ears",
    image: "/images/mattal/GKV03698.webp",
    images: [
      "/images/mattal/GKV03698.webp",
      "/images/mattal/GKV03712.webp",
      "/images/mattal/GKV03714.webp",
      "/images/mattal/GKV03715.webp",
      "/images/mattal/GKV03717.webp",
      "/images/mattal/GKV03720.webp",
    ],
    itemCount: 6,
    purity: "Traditional Temple Kemp & Seed Pearls",
    type: "single",
    products: ["Mattal"],
  },
  {
    key: "Rakodi",
    slug: "rakodi",
    label: "Rakodi",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Hand-Chased Traditional Rakodi Adornments for Bridal Coiffure",
    image: "/images/rakodi/temple-jewellery-1.webp",
    images: [
      "/images/rakodi/temple-jewellery-1.webp",
      "/images/rakodi/temple-jewellery-2.webp",
      "/images/rakodi/temple-jewellery-3.webp",
      "/images/rakodi/temple-jewellery-5.webp",
      "/images/rakodi/temple-jewellery-10.webp",
      "/images/rakodi/temple-jewellery-21.webp",
    ],
    itemCount: 6,
    purity: "Sacred Temple Coiffure Artistry",
    type: "single",
    products: ["Rakodi"],
  },
  {
    key: "Earrings",
    slug: "earrings",
    label: "Earrings",
    tagline: "Vintage Handcrafted Original Temple Kemp Jewellery",
    subtitle: "Timeless Handcrafted Earrings Set with Rubies, Emeralds & Pearls",
    image: "/images/earrings/GKV03693.webp",
    images: [
      "/images/earrings/GKV03693.webp",
      "/images/earrings/GKV03695.webp",
      "/images/earrings/GKV03699.webp",
      "/images/earrings/GKV03725.webp",
      "/images/earrings/GKV03727.webp",
      "/images/earrings/GKV03729.webp",
    ],
    itemCount: 6,
    purity: "Original Temple Kemp & Pearl Craft",
    type: "single",
    products: ["Earrings"],
  },
];

const SLUG_ALIASES: Record<string, string> = {
  longharam: "long-haram",
  "long haram": "long-haram",
};

export function getCategoryBySlug(rawSlug?: string): Category | undefined {
  if (!rawSlug) return undefined;
  const decoded = decodeURIComponent(rawSlug).trim().toLowerCase();
  const normalized = SLUG_ALIASES[decoded] || decoded;
  return categories.find(
    (cat) => cat.slug.toLowerCase() === normalized || cat.key.toLowerCase() === normalized
  );
}