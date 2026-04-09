import React from "react";
import Image from "next/image";

type LogoProps = {
  variant?: "auto" | "white" | "dark";
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  alt?: string;
};

export function Logo({
  variant = "auto",
  fill = false,
  width = 180,
  height = 48,
  sizes,
  className,
  alt = "Lucas Construction",
}: LogoProps) {
  // choose base names for dark / white variants
  const base = variant === "white" ? "logo-white" : "logo";
  const svg = `/images/${base}.svg`;
  // responsive rasters we generate
  const sizesList = [320, 640, 1024];
  const webpSrcSet = sizesList.map((w) => `/images/${base}-${w}.webp ${w}w`).join(', ');
  const pngSrcSet = sizesList.map((w) => `/images/${base}-${w}.png ${w}w`).join(', ');

  // If the rasterized assets exist, prefer them (webp -> png -> svg fallback).
  // Use a <picture> so browsers that support WebP will pick it.
  // Prefer modern raster formats (WebP) via <picture>, with a Next.js Image fallback using the SVG.
  // The `next/image` mock used in tests returns a plain <img>, so this still works in unit tests.
  if (fill) {
    return (
      <picture>
        <source srcSet={webpSrcSet} type="image/webp" sizes={sizes} />
        <source srcSet={pngSrcSet} type="image/png" sizes={sizes} />
        <div className={`${className ?? ""} relative`}>
          <Image src={svg} alt={alt} fill style={{ objectFit: 'contain' }} sizes={sizes} />
        </div>
      </picture>
    );
  }

  return (
    <picture>
      <source srcSet={webpSrcSet} type="image/webp" sizes={sizes} />
      <source srcSet={pngSrcSet} type="image/png" sizes={sizes} />
      <Image src={svg} alt={alt} width={width} height={height} className={className} sizes={sizes} />
    </picture>
  );
}

export default Logo;
