"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { imageSlots } from "@/lib/assets";

export function EditorialSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-[#EFEDE6] px-5 pb-20 pt-20 min-[390px]:px-6 sm:px-6 lg:px-8 lg:pb-28 lg:pt-28"
      aria-labelledby="sobre-pamela"
    >
      <motion.div
        className="mx-auto grid max-w-[930px] gap-10 lg:grid-cols-[0.44fr_0.56fr] lg:items-center lg:gap-16"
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
              className="h-[390px] rounded-[4px] bg-ivory sm:h-[520px] lg:h-[548px]"
              imageClassName="object-cover"
            />
          </div>
        </div>

        <div className="lg:-mt-10">
          <h2 className="max-w-[36rem] font-display text-[2.75rem] font-medium leading-[0.92] text-text min-[390px]:text-[3rem] sm:text-[4.05rem]">
            Cuidado que respeita
            <br />
            a sua <em className="italic">individualidade.</em>
          </h2>
          <p className="mt-7 max-w-[33rem] font-sans text-[0.98rem] leading-8 text-text/68 sm:text-[1.05rem] sm:leading-8">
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
