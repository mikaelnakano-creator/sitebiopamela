"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function EditorialSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="px-5 pb-20 pt-24 min-[390px]:px-6 sm:px-6 lg:px-8 lg:pb-28 lg:pt-28"
      aria-labelledby="sobre-pamela"
    >
      <motion.div
        className="mx-auto grid max-w-[930px] gap-9 lg:grid-cols-[0.44fr_0.56fr] lg:items-center lg:gap-16"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div>
          <p
            id="sobre-pamela"
            className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sage-dark"
          >
            Sobre Pamela
          </p>
          <div className="mt-6 lg:mt-8">
            <ImageWithFallback
              slot={imageSlots.hero}
              sizes="(min-width: 1024px) 390px, calc(100vw - 40px)"
              className="h-[390px] rounded-[8px] border border-text/10 bg-ivory sm:h-[520px] lg:h-[560px]"
              imageClassName="object-cover"
            />
          </div>
        </div>

        <div className="lg:pt-10">
          <p className="max-w-[33rem] font-sans text-[1.02rem] leading-8 text-text/72 sm:text-lg sm:leading-9">
            Meu propósito é oferecer um cuidado individualizado, unindo técnica,
            conhecimento e sensibilidade para valorizar a beleza de forma natural.
            Cada atendimento é pensado respeitando as características, necessidades
            e objetivos de cada paciente.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
