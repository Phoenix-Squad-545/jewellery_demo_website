import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getThumbUrl } from "../../utils/imageUrl";

interface CategoryCardProps {
  label: string;
  tagline?: string;
  image: string;
  slug: string;
  itemCount?: number;
  products?: string[];
}

export default function CategoryCard({
  label,
  tagline,
  image,
  slug,
  products,
}: CategoryCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/gallery/${slug}`, {
      state: {
        category: slug,
        product: products?.[0] || label,
        parentImage: image,
      },
    });
  };

  return (
    <div
      onClick={handleClick}
      className="group relative bg-[#FFFDF9] rounded-sm overflow-hidden border border-[#E8DCC8] hover:border-[#C5A059] shadow-sm hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col"
    >
      {/* Corner Filigree Borders on hover */}
      <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-20" />
      <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-20" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-20" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-20" />

      {/* Image Container preserving native 3:2 aspect ratio */}
      <div className="relative aspect-[3/2] overflow-hidden bg-[#FAF7F2]">
        <img
          src={getThumbUrl(image)}
          alt={label}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover will-change-transform transition-transform duration-300 ease-out group-hover:scale-105"
        />

        {/* Elegant Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#250308]/90 via-[#250308]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-150" />

        {/* Floating Content at Bottom */}
        <div className="absolute bottom-4 inset-x-4 z-10 text-white">

          <h3 className="font-cinzel text-lg md:text-xl font-bold text-white group-hover:text-[#DFB76C] transition-colors duration-150">
            {label}
          </h3>

          {tagline && (
            <p className="text-xs text-white/80 font-sans mt-1 line-clamp-1">
              {tagline}
            </p>
          )}

          {/* Hover Reveal Action */}
          <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-[#DFB76C] font-cinzel tracking-wider uppercase opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-100 ease-out">
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 text-[#DFB76C]" />
          </div>
        </div>
      </div>
    </div>
  );
}