"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BrandMark } from "@/components/BrandMark";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { LilyDecoration } from "@/components/LilyDecoration";
import { imageSlots } from "@/lib/assets";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden px-4 pb-8 pt-5 sm:px-6 lg:px-8">
      <LilyDecoration className="-right-14 top-10 h-48 w-48 opacity-35 sm:right-2 lg:right-12" />
      <div className="mx-auto grid max-w-6xl gap-6 lg:min-h-[760px] lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
        <motion.div
          className="relative z-10 flex flex-col pb-1 pt-2 lg:pb-16"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <BrandMark />
          <div className="mt-10 max-w-[34rem] lg:mt-16">
            <p className="mb-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold">
              beleza com propósito
            </p>
            <h1 className="font-display text-[4.05rem] font-medium leading-[0.88] text-text sm:text-[5.35rem] lg:text-[6.9rem]">
              Pamela
              <span className="block pl-10 italic text-sage-dark sm:pl-16">Santos</span>
            </h1>
            <p className="mt-7 max-w-[26rem] font-display text-4xl leading-[0.98] text-text sm:text-5xl">
              Cuidado, técnica e naturalidade em cada detalhe.
            </p>
            <p className="mt-5 max-w-[24rem] font-sans text-base leading-7 text-text/68">
              Estética avançada com atendimento personalizado e uma experiência pensada
              para valorizar sua beleza com leveza.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
        >
          <div className="absolute -left-4 top-6 hidden h-[70%] w-10 border-l border-t border-gold/60 lg:block" />
          <ImageWithFallback
            slot={imageSlots.hero}
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="aspect-[4/5] min-h-[430px] rounded-[8px] shadow-soft sm:aspect-[5/4] lg:aspect-[4/5] lg:min-h-[680px]"
          />
          <div className="absolute bottom-4 left-4 max-w-[13rem] rounded-[8px] bg-background/92 px-4 py-3 shadow-soft backdrop-blur">
            <p className="font-sans text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-sage-dark">
              Esteticista e Cosmetóloga
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
