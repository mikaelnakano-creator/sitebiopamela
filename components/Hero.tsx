"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandMark } from "@/components/BrandMark";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-4 pb-4 pt-4 sm:px-6 lg:px-8 lg:pt-8">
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
          <div className="absolute bottom-4 left-4 rounded-full border border-[rgba(249,248,243,0.45)] bg-[rgba(38,38,37,0.58)] px-4 py-2 backdrop-blur-sm sm:bottom-5 sm:left-5">
            <p className="max-w-[12rem] font-sans text-[0.68rem] font-semibold uppercase leading-[1.25] tracking-[0.18em] text-ivory sm:max-w-none sm:text-xs">
              Esteticista e Cosmetóloga
            </p>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center pt-7 sm:pt-9"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
        >
          <BrandMark className="items-center text-center" />
        </motion.div>
      </div>
    </section>
  );
}
