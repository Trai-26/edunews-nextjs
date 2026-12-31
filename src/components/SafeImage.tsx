"use client";

import { useState } from "react";
import { DEFAULT_FALLBACK_IMAGE } from "@/lib/utils";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = "h-full w-full object-cover" }: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src || DEFAULT_FALLBACK_IMAGE);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        if (imgSrc !== DEFAULT_FALLBACK_IMAGE) {
          setImgSrc(DEFAULT_FALLBACK_IMAGE);
        }
      }}
    />
  );
}
