import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Eye, X } from "lucide-react";
import { getThumbUrl } from "../../utils/imageUrl";
import ZoomableImageViewer from "../common/ZoomableImageViewer";

interface BrowseItemProps {
  image: string;
  index?: number;
}

export default function BrowseItem({ image, index = 0 }: BrowseItemProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const thumbSrc = getThumbUrl(image);

  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  return (
    <>
      <div
        onClick={() => setModalOpen(true)}
        className="relative group overflow-hidden cursor-pointer rounded-xs border border-[#E8DCC8] hover:border-[#C5A059] transition-colors duration-150 aspect-square bg-[#FAF7F2]"
      >
        <img
          src={thumbSrc}
          alt={`Heritage Archive Piece ${index + 1}`}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover will-change-transform transition-transform duration-200 ease-out group-hover:scale-105"
        />

        {/* Instant Hover View Overlay */}
        <div className="absolute inset-0 bg-[#250308]/55 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-75 ease-out gap-2 pointer-events-none">
          <span className="w-8 h-8 rounded-full bg-[#35040D] border border-[#C5A059] flex items-center justify-center text-[#DFB76C] shadow-lg transform translate-y-1 group-hover:translate-y-0 transition-transform duration-100 ease-out">
            <Eye className="w-3.5 h-3.5" />
          </span>
          <span className="font-cinzel text-[10px] tracking-[0.2em] uppercase text-[#DFB76C] font-semibold">
            View Piece
          </span>
        </div>
      </div>

      {/* Lightbox Modal portaled to document.body so it never overlaps with header/footer */}
      {modalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-[#C5A059]/60 p-3 sm:p-5 rounded-sm shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-3 right-3 z-40 w-9 h-9 rounded-full bg-white text-[#35040D] border border-[#C5A059] flex items-center justify-center hover:bg-[#FAF7F2] shadow-md transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="h-[68vh] sm:h-[76vh] w-full bg-white flex items-center justify-center overflow-hidden rounded-xs">
                <ZoomableImageViewer
                  src={image}
                  alt="Radha Gold Jewellers Royal Creation"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}