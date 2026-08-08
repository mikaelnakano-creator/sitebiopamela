"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { LilyDecoration } from "@/components/LilyDecoration";
import { imageSlots } from "@/lib/assets";

export function EditorialSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
      <LilyDecoration className="-left-16 top-14 h-52 w-52 opacity-30" />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -right-3 top-8 h-[82%] w-full rounded-[8px] bg-sage-light/70" />
          <ImageWithFallback
            slot={imageSlots.editorial}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="relative aspect-[4/5] rounded-[8px] shadow-soft"
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="relative"
        >
          <span className="mb-8 block h-px w-24 bg-gold" />
          <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-sage-dark">
            Beleza com propósito
          </p>
          <h2 className="mt-5 max-w-[34rem] font-display text-5xl font-medium leading-[0.94] text-text sm:text-6xl lg:text-7xl">
            Cada pele é única.
          </h2>
          <p className="mt-6 max-w-[29rem] font-sans text-base leading-7 text-text/70 sm:text-lg">
            Cuidado, técnica e naturalidade fazem parte de cada atendimento.
          </p>
          <div className="mt-10 border-l border-gold/70 pl-5">
            <p className="font-display text-3xl text-text">Pamela Santos</p>
            <p className="mt-1 font-sans text-sm uppercase tracking-[0.16em] text-sage-dark">
              Esteticista e Cosmetóloga
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
