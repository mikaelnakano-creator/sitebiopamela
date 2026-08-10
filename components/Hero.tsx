"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-5 pb-0 pt-9 min-[390px]:px-6 sm:px-6 lg:px-8 lg:pt-10">
      <div className="mx-auto max-w-[620px]">
        <motion.div
          className="mx-auto h-[46px] w-[210px] min-[390px]:w-[220px] md:h-[54px] md:w-[255px]"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <BrandLogo priority className="h-full w-full" />
        </motion.div>

        <motion.div
          className="relative mx-auto mt-8"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        >
          <ImageWithFallback
            slot={imageSlots.editorial}
            priority
            sizes="(min-width: 768px) 620px, calc(100vw - 40px)"
            className="h-[350px] rounded-[8px] border border-text/10 bg-ivory min-[390px]:h-[375px] sm:h-[430px]"
            imageClassName="object-cover"
          />
        </motion.div>

        <motion.p
          className="mt-5 text-center font-sans text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sage-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
        >
          Esteticista · Cosmetóloga
        </motion.p>
      </div>
    </section>
  );
}
