import React, { useState, useEffect } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../components/common/BreadCrumbs";
import { categories, getCategoryBySlug } from "../data/categories";
import { useCart } from "../context/CartContext";
import { Product } from "../data/products";
import {
  Sparkles,
  Eye,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  X,
  Heart,
  Camera,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useAppDispatchHook, useAppSelectorHook } from "../redux/store";
import {
  addToWishlist,
  setWishlistOpen,
  toggleWishlist,
} from "../redux/slices/wishlistSlice";
import { getThumbUrl } from "../utils/imageUrl";

export default function CategoryDetail() {
  const navigate = useNavigate();
  const { category: categoryParam } = useParams();

  const categoryData = getCategoryBySlug(categoryParam);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const { setTryOnProduct, showToast } = useCart();
  const dispatch = useAppDispatchHook();
  const wishlistItems = useAppSelectorHook((state) => state.wishlist.items);

  const productImages = categoryData?.images ?? [];

  // Reset lightbox when switching between categories
  useEffect(() => {
    setSelectedIndex(null);
  }, [categoryParam]);

  // Keyboard navigation for lightbox modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null || productImages.length === 0) return;
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % productImages.length : null));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + productImages.length) % productImages.length : null
        );
      }
      if (e.key === "Escape") {
        setSelectedIndex(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, productImages.length]);

  // Redirect invalid category URLs to homepage
  if (!categoryData) {
    return <Navigate to="/" replace />;
  }

  const currentTitle = categoryData.label;
  const bannerImage = categoryData.image;

  const handleWhatsAppInquiry = (index: number) => {
    const text = encodeURIComponent(
      `Namaste Radha Gold Jewellers! I am interested in ${currentTitle} Design #${index + 1} from your temple jewellery collection. Please share availability and showroom viewing appointment details.`
    );
    window.open(`https://wa.me/919444475473?text=${text}`, "_blank");
  };

  const createPseudoProduct = (imgSrc: string, index: number): Product => ({
    id: `item-${categoryData.slug}-${index + 1}`,
    name: `${currentTitle} Temple Piece #${index + 1}`,
    category: categoryData.key,
    categorySlug: categoryData.slug,
    collections: ["bestseller"],
    price: 0,
    image: imgSrc,
    purity: categoryData.purity,
    weight: "Handcrafted Temple Finish",
    description: `Authentic handcrafted South Indian temple ${currentTitle} featuring traditional Nakashi detailing and kemp artistry.`,
    hallmark: "Original Temple Craft",
    inStock: true,
  });

  const handleAddToWishlist = (prod: Product, openDrawer = true) => {
    const alreadySaved = wishlistItems.some((item) => item.id === prod.id);
    if (!alreadySaved) {
      dispatch(addToWishlist(prod));
      showToast(`Added "${prod.name}" to your Wishlist`);
    }
    if (openDrawer) {
      dispatch(setWishlistOpen(true));
    }
  };

  const currentModalImage =
    selectedIndex !== null ? productImages[selectedIndex] : null;

  return (
    <>
      {/* Royal Category Hero Banner */}
      <div className="relative h-[340px] md:h-[400px] overflow-hidden bg-[#240308] flex items-center justify-center">
        <img
          src={getThumbUrl(bannerImage)}
          alt={currentTitle}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#240308] via-[#35040D]/75 to-[#240308]/90" />
        <div className="absolute inset-0 pattern-jaali-dark opacity-30 pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl px-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#35040D] border border-[#C5A059] text-[#DFB76C] text-xs font-cinzel uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            {categoryData.purity}
          </div>

          <h1 className="font-cinzel text-4xl md:text-5xl text-white font-extrabold tracking-tight">
            {currentTitle}
          </h1>

          <p className="font-cormorant italic text-lg md:text-xl text-[#DFB76C]">
            {categoryData.subtitle}
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <span className="h-px w-12 bg-[#C5A059]" />
            <span className="w-2 h-2 rotate-45 bg-[#C5A059]" />
            <span className="h-px w-12 bg-[#C5A059]" />
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <Breadcrumb
        current={currentTitle}
        parents={[{ name: "Royal Gallery", path: "/gallery" }]}
      />

      {/* Category Switcher Strip */}
      <div className="bg-[#FFFDF9] border-b border-[#E8DCC8] py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-start lg:justify-center gap-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => {
            const isActive = cat.slug === categoryData.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate(`/gallery/${cat.slug}`)}
                className={`px-3.5 py-1.5 rounded-sm font-cinzel text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#35040D] text-[#DFB76C] border border-[#C5A059] shadow-sm"
                    : "bg-[#FAF7F2] text-[#4A3E3B] border border-[#E8DCC8] hover:border-[#C5A059] hover:text-[#35040D]"
                }`}
              >
                {cat.label} ({cat.itemCount})
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Images Gallery Grid */}
      <section className="py-16 bg-[#FAF7F2] border-t border-[#E8DCC8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between pb-8 mb-10 border-b border-[#ECE3D2] gap-4">
            <div>
              <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-[#35040D]">
                Exquisite {currentTitle} Collection
              </h2>
              <p className="text-xs text-[#5D5350] font-sans mt-1">
                Showing all {productImages.length} authentic handcrafted {currentTitle.toLowerCase()} pieces from our Mylapore treasury
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-cinzel uppercase tracking-wider text-[#A98239]">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>Original Handcrafted Temple Jewellery</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {productImages.map((src, index) => {
              const pseudoProd = createPseudoProduct(src, index);
              const isWishlisted = wishlistItems.some((item) => item.id === pseudoProd.id);

              return (
                <div
                  key={src}
                  className="group relative bg-[#FFFDF9] rounded-sm border border-[#E8DCC8] hover:border-[#C5A059] shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden"
                >
                  {/* Corner Filigree Borders on hover */}
                  <span className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-10" />
                  <span className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-10" />
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-10" />
                  <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#C5A059]/0 group-hover:border-[#C5A059] transition-colors duration-150 z-10" />

                  {/* Image Container preserving original aspect ratio */}
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF7F2] p-2 flex items-center justify-center cursor-pointer"
                    onClick={() => setSelectedIndex(index)}
                  >
                    <img
                      src={getThumbUrl(src)}
                      alt={`${currentTitle} design ${index + 1}`}
                      loading={index < 6 ? "eager" : "lazy"}
                      decoding="async"
                      className="max-w-full max-h-full w-auto h-auto object-contain will-change-transform transition-transform duration-200 ease-out group-hover:scale-105"
                    />

                    {/* Wishlist Heart Icon */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(toggleWishlist(pseudoProd));
                      }}
                      className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer shadow-md ${
                        isWishlisted
                          ? "bg-[#580D1A] text-[#DFB76C] border-[#DFB76C] scale-105"
                          : "bg-[#FFFDF9]/90 text-[#6B5E5B] border-[#E8DCC8] hover:text-[#580D1A] hover:bg-white"
                      }`}
                      title={isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                    </button>

                    {/* Hover actions */}
                    <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-center gap-1.5 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-100 ease-out">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTryOnProduct(pseudoProd);
                        }}
                        className="flex-1 py-1.5 bg-[#35040D] hover:bg-[#4A0E17] text-[#DFB76C] font-cinzel text-[10px] tracking-wider uppercase font-semibold rounded-sm shadow-md transition flex items-center justify-center gap-1 cursor-pointer border border-[#C5A059]"
                        title="Virtual Try-On"
                      >
                        <Camera className="w-3.5 h-3.5 text-[#DFB76C]" />
                        <span>Try-On</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedIndex(index);
                        }}
                        className="py-1.5 px-2.5 bg-white/95 hover:bg-white text-[#35040D] font-cinzel text-[10px] tracking-wider uppercase font-semibold rounded-sm shadow-md transition flex items-center justify-center gap-1 cursor-pointer border border-[#C5A059]/40"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWhatsAppInquiry(index);
                        }}
                        className="p-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-sm shadow-md transition cursor-pointer"
                        title="WhatsApp Inquiry"
                      >
                        <FaWhatsapp className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Card Footer Details */}
                  <div className="p-4 flex flex-col flex-1 justify-between bg-[#FFFDF9] border-t border-[#ECE3D2]">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#A98239] font-semibold mb-0.5">
                        Piece #{categoryData.slug.toUpperCase()}-{(index + 1).toString().padStart(2, "0")}
                      </div>
                      <h4 className="font-cinzel text-sm text-[#35040D] font-bold line-clamp-1">
                        {currentTitle} Design #{index + 1}
                      </h4>
                      <p className="text-[11px] text-[#736360] font-sans mt-0.5">
                        {categoryData.purity}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#ECE3D2] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[11px] text-[#580D1A] font-cinzel uppercase tracking-wider font-semibold">
                        <Sparkles className="w-3 h-3 text-[#A98239]" />
                        <span>Heritage Design</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToWishlist(pseudoProd, true)}
                        className={`px-3 py-1.5 font-cinzel text-[10px] tracking-wider uppercase font-semibold rounded-sm border transition flex items-center gap-1 shadow-sm cursor-pointer ${
                          isWishlisted
                            ? "bg-[#580D1A] text-[#DFB76C] border-[#DFB76C]"
                            : "bg-[#35040D] hover:bg-[#580D1A] text-[#DFB76C] border-[#C5A059]"
                        }`}
                      >
                        <Heart className={`w-3 h-3 text-[#DFB76C] ${isWishlisted ? "fill-current" : ""}`} />
                        {isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Full-Aspect Preview and Prev/Next Controls */}
      {currentModalImage !== null && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/30 backdrop-blur-xs p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-white border border-[#C5A059]/60 rounded-sm p-4 sm:p-6 shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white text-[#35040D] border border-[#C5A059] flex items-center justify-center hover:bg-[#FAF7F2] shadow-md transition cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() =>
                setSelectedIndex((selectedIndex - 1 + productImages.length) % productImages.length)
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#35040D] border border-[#C5A059]/70 flex items-center justify-center hover:bg-[#FAF7F2] shadow-md transition cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => setSelectedIndex((selectedIndex + 1) % productImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#35040D] border border-[#C5A059]/70 flex items-center justify-center hover:bg-[#FAF7F2] shadow-md transition cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="max-h-[70vh] w-full bg-white flex items-center justify-center overflow-hidden rounded-xs">
              <img
                src={currentModalImage}
                alt={`${currentTitle} Design #${selectedIndex + 1}`}
                className="max-h-[70vh] max-w-full object-contain"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-[#E8DCC8] w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-[#251D1B] text-xs">
              <div className="text-center sm:text-left">
                <p className="font-cinzel text-sm text-[#35040D] font-bold">
                  {currentTitle} #{selectedIndex + 1} of {productImages.length}
                </p>
                <p className="text-[11px] text-[#5D5350]">
                  {categoryData.purity} · Handcrafted in Mylapore, Chennai
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    const pseudo = createPseudoProduct(currentModalImage, selectedIndex);
                    setSelectedIndex(null);
                    setTryOnProduct(pseudo);
                  }}
                  className="px-4 py-2 bg-[#FAF7F2] text-[#35040D] font-cinzel text-xs uppercase tracking-wider font-semibold rounded border border-[#C5A059] hover:bg-[#F5EFE6] transition cursor-pointer flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5 text-[#A98239]" />
                  Virtual Try-On
                </button>

                {(() => {
                  const modalProd = createPseudoProduct(currentModalImage, selectedIndex);
                  const isModalWishlisted = wishlistItems.some((item) => item.id === modalProd.id);
                  return (
                    <button
                      onClick={() => {
                        setSelectedIndex(null);
                        handleAddToWishlist(modalProd, true);
                      }}
                      className={`px-4 py-2 font-cinzel text-xs uppercase tracking-wider font-semibold rounded border transition cursor-pointer flex items-center gap-1.5 ${
                        isModalWishlisted
                          ? "bg-[#580D1A] text-[#DFB76C] border-[#DFB76C]"
                          : "bg-[#35040D] text-[#DFB76C] border-[#C5A059] hover:bg-[#580D1A]"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isModalWishlisted ? "fill-current" : ""}`} />
                      {isModalWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                    </button>
                  );
                })()}

                <button
                  onClick={() => handleWhatsAppInquiry(selectedIndex)}
                  className="px-4 py-2 bg-[#1F4E34] text-white font-sans text-xs tracking-wide rounded hover:bg-[#163825] transition cursor-pointer flex items-center gap-1.5"
                >
                  <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" />
                  Inquire on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}