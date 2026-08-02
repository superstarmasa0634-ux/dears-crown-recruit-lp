"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageContent } from "@/data/site";
import { Reveal } from "./Reveal";

type ImageSectionProps = Omit<ImageContent, "id" | "story" | "applicationCta" | "priority"> & {
  className?: string;
};

export function ImageSection({ src, alt, width, height, className = "" }: ImageSectionProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <Reveal>
      <figure className={`overflow-hidden rounded-md bg-[#f4efe8] shadow-[0_3px_16px_rgba(50,38,27,0.035)] ${className}`}>
        {hasError ? (
          <div
            role="img"
            aria-label={`${alt}（素材準備中）`}
            className="w-full bg-gradient-to-b from-[#f7f3ed] to-[#eee7de]"
            style={{ aspectRatio: `${width} / ${height}` }}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            sizes="(max-width: 960px) 100vw, 960px"
            className="h-auto w-full"
            onError={() => setHasError(true)}
          />
        )}
      </figure>
    </Reveal>
  );
}
