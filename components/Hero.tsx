"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-4 pb-0 pt-4 sm:px-6 lg:px-8 lg:pt-8">
      <div className="mx-auto max-w-[1040px]">
        <motion.div
          className="relative mx-auto max-w-[760px]"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985, y: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <ImageWithFallback
            slot={imageSlots.editorial}
            priority
            sizes="(min-width: 1024px) 760px, calc(100vw - 32px)"
            className="aspect-[4/5] min-h-[420px] rounded-[28px] shadow-soft sm:min-h-[560px] sm:rounded-[32px] lg:min-h-[720px]"
          />
          <div className="absolute bottom-4 left-4 inline-flex w-fit rounded-full border border-[rgba(249,248,243,0.42)] bg-[rgba(38,38,37,0.56)] px-3 py-1.5 backdrop-blur-sm sm:bottom-5 sm:left-5">
            <p className="whitespace-nowrap font-sans text-[0.72rem] font-medium leading-none tracking-[0.04em] text-ivory sm:text-xs">
              Esteticista e cosmetóloga
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
