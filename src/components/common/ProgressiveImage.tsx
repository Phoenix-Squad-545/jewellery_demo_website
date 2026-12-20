import React, { useEffect, useState } from "react";
import { getThumbUrl } from "../../utils/imageUrl";

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders the cached 900px thumbnail directly at full opacity on frame 0 (eliminating
 * opacity fade flickers on Next/Prev switching), shows a subtle spinner only while an
 * uncached thumbnail is downloading, and layers the decoded full-res image cleanly on top.
 */
export default function ProgressiveImage({
  src,
  alt,
  className = "w-full h-full object-contain",
}: ProgressiveImageProps) {
  const thumbSrc = getThumbUrl(src);
  const [loadedThumbSrc, setLoadedThumbSrc] = useState<string | null>(() => {
    const probe = new Image();
    probe.src = thumbSrc;
    return probe.complete ? thumbSrc : null;
  });
  const [decodedHiResSrc, setDecodedHiResSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const thumbImg = new Image();
    thumbImg.src = thumbSrc;
    if (thumbImg.complete) {
      setLoadedThumbSrc(thumbSrc);
    } else {
      thumbImg.onload = () => {
        if (!cancelled) setLoadedThumbSrc(thumbSrc);
      };
    }

    if (src && src !== thumbSrc) {
      const hiRes = new Image();
      hiRes.src = src;
      hiRes.onload = () => {
        if (typeof hiRes.decode === "function") {
          hiRes
            .decode()
            .then(() => {
              if (!cancelled) setDecodedHiResSrc(src);
            })
            .catch(() => {
              if (!cancelled) setDecodedHiResSrc(src);
            });
        } else if (!cancelled) {
          setDecodedHiResSrc(src);
        }
      };
    }

    return () => {
      cancelled = true;
    };
  }, [src, thumbSrc]);

  const isThumbReady = loadedThumbSrc === thumbSrc;
  const isHiResReady = decodedHiResSrc === src && src !== thumbSrc;

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-white">
      {!isThumbReady && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 pointer-events-none"
          aria-hidden="true"
        >
          <span className="w-8 h-8 rounded-full border-2 border-[#E8DCC8] border-t-[#35040D] animate-spin" />
        </div>
      )}

      <img
        src={thumbSrc}
        alt={alt}
        decoding="sync"
        onLoad={() => setLoadedThumbSrc(thumbSrc)}
        className={className}
      />

      {isHiResReady && (
        <img
          src={src}
          alt={alt}
          decoding="sync"
          className={`absolute inset-0 ${className}`}
        />
      )}
    </div>
  );
}
