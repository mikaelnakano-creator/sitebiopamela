"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-5 pb-0 pt-11 min-[390px]:px-6 sm:px-6 lg:px-8 lg:pt-14">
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
          className="relative mx-auto mt-10"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        >
          <ImageWithFallback
            slot={imageSlots.editorial}
            priority
            sizes="(min-width: 768px) 620px, calc(100vw - 40px)"
            className="h-[358px] rounded-[6px] bg-ivory min-[390px]:h-[382px] sm:h-[438px]"
            imageClassName="object-cover"
          />
          <span
            className="absolute bottom-5 left-6 h-px w-12 bg-gold/85 min-[430px]:w-14"
            aria-hidden="true"
          />
        </motion.div>

        <motion.p
          className="mt-5 text-center font-sans text-[0.69rem] font-medium uppercase tracking-[0.24em] text-sage-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
        >
          Esteticista & Cosmetóloga
        </motion.p>
      </div>
    </section>
  );
}
