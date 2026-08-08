"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageSlot } from "@/lib/assets";
import { cn } from "@/lib/utils";

type ImageWithFallbackProps = {
  slot: ImageSlot;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes: string;
};

export function ImageWithFallback({
  slot,
  className,
  imageClassName,
  priority = false,
  sizes
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = failed || !slot.src;

  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      {showFallback ? (
        <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-[linear-gradient(135deg,#f9f8f3,#e5e8dd)] p-5 text-left">
          <span className="h-px w-12 bg-gold" />
          <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sage-dark">
            {slot.title}
          </span>
          <span className="max-w-[16rem] font-sans text-sm leading-snug text-text/75">
            {slot.description}
          </span>
          <span className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-text/45">
            {slot.width} × {slot.height}px
          </span>
        </div>
      ) : (
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
          style={{ objectPosition: slot.objectPosition || "50% 50%" }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
