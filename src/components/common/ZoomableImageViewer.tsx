import React, { useEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import ProgressiveImage from "./ProgressiveImage";

interface ZoomableImageViewerProps {
  src: string;
  alt: string;
  className?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export default function ZoomableImageViewer({
  src,
  alt,
  className = "w-full h-full object-contain",
}: ZoomableImageViewerProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  // Reset zoom and pan whenever the displayed image changes
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    dragStartRef.current = null;
  }, [src]);

  const applyZoom = (nextZoom: number) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(nextZoom.toFixed(2))));
    setZoom(clamped);
    if (clamped <= 1) {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyZoom(zoom + ZOOM_STEP);
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyZoom(zoom - ZOOM_STEP);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    applyZoom(1);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    applyZoom(zoom + delta);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (zoom > 1) {
      applyZoom(1);
    } else {
      applyZoom(2);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture was already released
      }
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-white overflow-hidden select-none ${
        zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
      }`}
      onWheel={handleWheel}
      onDoubleClick={handleDoubleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Zoomed/Panned Image Surface */}
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transition: isDragging ? "none" : "transform 0.15s ease-out",
          transformOrigin: "center center",
        }}
      >
        <ProgressiveImage src={src} alt={alt} className={`${className} pointer-events-none`} />
      </div>

      {/* Floating Zoom In / Zoom Out / Reset Controls */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-white/95 border border-[#C5A059]/70 rounded-full px-2.5 py-1 shadow-md"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoom <= MIN_ZOOM}
          className="p-1.5 rounded-full text-[#35040D] hover:bg-[#FAF7F2] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
          aria-label="Zoom out"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className="min-w-[44px] text-center font-mono text-[11px] font-semibold text-[#35040D]">
          {Math.round(zoom * 100)}%
        </span>

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoom >= MAX_ZOOM}
          className="p-1.5 rounded-full text-[#35040D] hover:bg-[#FAF7F2] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
          aria-label="Zoom in"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        {zoom > 1 && (
          <button
            type="button"
            onClick={handleReset}
            className="ml-0.5 pl-1.5 border-l border-[#E8DCC8] p-1 rounded-full text-[#580D1A] hover:bg-[#FAF7F2] transition cursor-pointer"
            aria-label="Reset zoom"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
