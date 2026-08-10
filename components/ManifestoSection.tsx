"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ManifestoSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-sage-dark px-5 py-10 text-ivory min-[390px]:px-6 sm:px-6 lg:px-8 sm:py-12">
      <motion.div
        className="mx-auto flex min-h-[208px] max-w-[980px] flex-col justify-between"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.58, ease: "easeOut" }}
      >
        <div>
          <span className="mb-7 block h-px w-10 bg-gold/85" aria-hidden="true" />
          <p className="max-w-[34rem] font-display text-[2.38rem] font-medium leading-[0.9] text-ivory min-[390px]:text-[2.62rem] sm:text-[4.05rem]">
            Sua pele não precisa de excessos.
            <br />
            Precisa do <em className="italic">cuidado</em>
            <br />
            certo.
          </p>
        </div>
        <p className="mt-8 font-sans text-[0.68rem] font-medium uppercase tracking-[0.24em] text-ivory/60">
          Pamela Santos · Estética Avançada
        </p>
      </motion.div>
    </section>
  );
}
