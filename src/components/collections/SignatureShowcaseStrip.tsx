import React from "react";
import { useNavigate } from "react-router-dom";

interface ShowcaseItem {
  title: string;
  image: string;
  targetPath: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    title: "Original Temple Jewellery",
    image: "/assets/aistudio/Original_temple_jewellery_1a753634.webp",
    targetPath: "/gallery",
  },
  {
    title: "Diamond Jewellery",
    image: "/assets/aistudio/Diamond_jewellery_1fa98084.webp",
    targetPath: "/gallery",
  },
  {
    title: "Gold Jewellery",
    image: "/assets/aistudio/Pure_gold_jewellery_285ad7fc.webp",
    targetPath: "/gallery",
  },
  {
    title: "Jadau kundan jewellery",
    image: "/assets/aistudio/Jadau_kundan_jewellery_0d04272c.webp",
    targetPath: "/gallery",
  },
  {
    title: "Panchalogam Jewellery",
    image: "/assets/aistudio/Panchalogam_jewellery_14163b89.webp",
    targetPath: "/gallery",
  },
  {
    title: "Artificial Jewellery",
    image: "/assets/aistudio/Artificial__brass_dance_jewellery_2dc1238f.webp",
    targetPath: "/gallery",
  },
  {
    title: "Silver Articles",
    image: "/assets/aistudio/Silver_articles_ddf6dbef.webp",
    targetPath: "/gallery",
  },
  {
    title: "Bridal Jewellery",
    image: "/assets/aistudio/Bridal_jewellery_c480a490.webp",
    targetPath: "/gallery",
  },
];

const marqueeHighlights = [
  "Dealers & Manufacturers of 22ct Gold Jewellery",
  "Silver Vessels & Wares",
  "American Diamond Sets",
  "Leaf Gold Kundan Stone Sets",
  "Fashion Jewels",
  "Dance Jewels & More",
];

function MarqueeGroup() {
  return (
    <div className="flex items-center shrink-0">
      {marqueeHighlights.map((text, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-3 px-5 font-cinzel text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#35040D] whitespace-nowrap"
        >
          <span>{text}</span>
          <span className="text-[#C5A059] text-xs" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function SignatureShowcaseStrip() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-gradient-to-br from-[#FBF4E6] via-[#FFFDF9] to-[#F5EBD6] border-b border-[#C5A059]/40 overflow-hidden">
      {/* Subtle ornate gold radial shimmer on edges & jaali texture */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-[radial-gradient(ellipse_at_left_center,rgba(197,160,89,0.22)_0%,transparent_72%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-[radial-gradient(ellipse_at_right_center,rgba(197,160,89,0.22)_0%,transparent_72%)]" />
      <div className="pointer-events-none absolute inset-0 pattern-jaali opacity-35" />

      {/* Top Gold-Bordered Announcement Marquee */}
      <div className="relative z-10 w-full bg-gradient-to-r from-[#F2E3C6] via-[#FFF9EE] to-[#F2E3C6] border-b border-[#C5A059]/45 py-2.5 overflow-hidden marquee-wrapper shadow-[0_2px_10px_rgba(169,130,57,0.12)]">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#F2E3C6] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#F2E3C6] to-transparent z-10" />

        <div className="animate-marquee">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>

      {/* Full-Width 4x2 Jewellery Showcase Grid (eliminates wide blank side margins) */}
      <div className="relative z-10 w-full px-3 sm:px-6 lg:px-10 py-5 sm:py-7">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {showcaseItems.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => navigate(item.targetPath)}
              className="group relative flex flex-col items-center rounded-md overflow-hidden bg-[#FFFDF9] border border-[#DFCCA6] hover:border-[#C5A059] shadow-[0_4px_18px_rgba(53,4,13,0.07)] hover:shadow-[0_12px_28px_rgba(53,4,13,0.14)] transition-all duration-200 cursor-pointer p-2 sm:p-2.5"
            >
              {/* Delicate gold corner filigree accents on hover */}
              <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors z-20" />
              <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors z-20" />
              <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors z-20" />
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors z-20" />

              {/* Full uncropped image with rich ambient blurred backdrop */}
              <div className="relative w-full h-48 sm:h-56 xl:h-64 rounded-sm bg-[#F8F3EA] flex items-center justify-center overflow-hidden">
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-125 blur-lg opacity-65"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFDF9]/30 via-transparent to-[#FFFDF9]/30" />

                <img
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  decoding="async"
                  className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain drop-shadow-md will-change-transform transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>

              {/* Clean label below image */}
              <div className="w-full pt-3 pb-1 px-1 text-center border-t border-[#EFE5D3] mt-2">
                <h3 className="font-cinzel text-[11px] sm:text-xs font-bold tracking-[0.12em] uppercase text-[#35040D] group-hover:text-[#A98239] transition-colors leading-snug">
                  {item.title}
                </h3>
                <span className="block mx-auto mt-1.5 h-[1.5px] w-0 group-hover:w-12 bg-[#C5A059] transition-all duration-300" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
