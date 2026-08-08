"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function EditorialSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="sobre-mim">
      <div className="mx-auto max-w-[900px] text-center">
        <motion.h2
          id="sobre-mim"
          className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-sage-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Sobre mim
        </motion.h2>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto mt-7 max-w-[430px] sm:mt-9 lg:max-w-[470px]"
        >
          <ImageWithFallback
            slot={imageSlots.hero}
            sizes="(min-width: 1024px) 470px, calc(100vw - 32px)"
            className="relative aspect-[4/5] rounded-[28px] shadow-soft"
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="relative mx-auto mt-9 max-w-[760px]"
        >
          <span className="mx-auto mb-7 block h-px w-24 bg-gold" />
          <h3 className="font-display text-5xl font-medium leading-[0.96] text-text sm:text-6xl">
            Pamela Santos
          </h3>
          <p className="mt-3 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-sage-dark">
            Esteticista e Cosmetóloga
          </p>
          <div className="mx-auto mt-8 max-w-[700px] space-y-5 font-sans text-lg leading-8 text-[rgba(56,55,53,0.76)] sm:text-xl sm:leading-9">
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
    </section>
  );
}
