"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function EditorialSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="sobre-mim">
      <div className="mx-auto max-w-[1040px]">
        <motion.h2
          id="sobre-mim"
          className="mb-4 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.24em] text-sage-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Sobre mim
        </motion.h2>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <ImageWithFallback
            slot={imageSlots.hero}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="relative aspect-[4/5] rounded-[28px] shadow-soft"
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
          <h2 className="font-display text-4xl font-medium leading-[0.98] text-text sm:text-5xl lg:text-6xl">
            Pamela Santos
          </h2>
          <p className="mt-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-sage-dark">
            Esteticista e Cosmetóloga
          </p>
          <div className="mt-7 space-y-5 font-sans text-base leading-7 text-[rgba(56,55,53,0.72)] sm:text-lg sm:leading-8">
            <p>
              Minha missão é cuidar de cada paciente de forma individual, unindo
              técnica, conhecimento e um olhar atento para valorizar a beleza de
              forma natural.
            </p>
            <p>
              Acredito que cada pele possui necessidades únicas. Por isso, cada
              atendimento é pensado de maneira personalizada, respeitando
              características, objetivos e individualidade.
            </p>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
