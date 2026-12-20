import React from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../components/common/BreadCrumbs";
import { categories } from "../data/categories";
import { Crown } from "lucide-react";
import { getThumbUrl } from "../utils/imageUrl";

export default function Gallery() {
  const navigate = useNavigate();

  return (
    <>
      {/* Royal Gallery Hero Banner */}
      <div className="relative h-[360px] md:h-[420px] overflow-hidden bg-[#240308] flex items-center justify-center">
        <img
          src={getThumbUrl("/images/chutti/temple-jewellery-4.webp")}
          alt="Royal Indian Traditional Jewellery Gallery"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#240308] via-[#35040D]/70 to-[#240308]/90" />
        <div className="absolute inset-0 pattern-jaali-dark opacity-40 pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl px-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#35040D] border border-[#C5A059] text-[#DFB76C] text-xs font-cinzel uppercase tracking-[0.25em]">
            <Crown className="w-3.5 h-3.5" />
            Radha Gold Jewellers Archives
          </div>

          <h1 className="font-cinzel text-4xl md:text-5xl text-white font-extrabold tracking-tight">
            The Royal Treasury Gallery
          </h1>

          <p className="font-cormorant italic text-lg md:text-xl text-[#DFB76C]">
            Original South Indian Temple Jewellery, Kemp & Classical Bridal Creations
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <span className="h-px w-12 bg-[#C5A059]" />
            <span className="w-2 h-2 rotate-45 bg-[#C5A059]" />
            <span className="h-px w-12 bg-[#C5A059]" />
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <Breadcrumb current="Royal Gallery" />

      {/* Main Gallery Section */}
      <section className="py-16 bg-[#FAF7F2] border-t border-[#E8DCC8]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Explore Specific Category Taxonomies */}
          <div>
            <div className="text-center mb-10">
              <span className="text-xs uppercase tracking-[0.25em] text-[#A98239] font-cinzel font-semibold block mb-1">
                Taxonomy Portfolios
              </span>
              <h3 className="font-cinzel text-2xl text-[#35040D] font-bold">
                Explore Dedicated Category Portfolios
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.key}
                  onClick={() => navigate(`/gallery/${cat.slug}`)}
                  className="group relative aspect-[3/2] overflow-hidden rounded-sm border border-[#E8DCC8] hover:border-[#C5A059] cursor-pointer shadow-sm hover:shadow-lg transition-all"
                >
                  <img
                    src={getThumbUrl(cat.image)}
                    alt={cat.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250308]/90 via-[#250308]/30 to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 text-white text-center">
                    <h4 className="font-cinzel text-sm font-bold tracking-wider text-[#DFB76C] group-hover:text-white transition">
                      {cat.label}
                    </h4>
                    <span className="text-[11px] text-white/75 font-sans block mt-0.5">
                      {cat.itemCount} Designs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}