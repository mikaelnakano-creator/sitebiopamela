"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ProcedurePackage } from "@/data/procedimentos";
import { createWhatsAppLink } from "@/lib/config";

type PackageCardProps = {
  pack: ProcedurePackage;
  index: number;
};

export function PackageCard({ pack, index }: PackageCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const message = `Olá, Pamela! Vim pelo catálogo e tenho interesse no pacote de 4 sessões de ${pack.name}.`;

  return (
    <motion.article
      className="relative overflow-hidden rounded-[8px] bg-text p-5 text-white shadow-soft sm:p-6"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.045, 0.2), ease: "easeOut" }}
    >
      <div className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/35" />
      <div className="relative">
        <span className="inline-flex rounded-full bg-gold px-3 py-1 font-sans text-[0.66rem] font-bold uppercase tracking-[0.14em] text-text">
          20% OFF
        </span>
        <h3 className="mt-5 font-display text-4xl font-medium leading-[0.92]">{pack.name}</h3>
        <p className="mt-4 font-sans text-sm uppercase tracking-[0.14em] text-white/55">
          {pack.calculation}
        </p>
        <div className="mt-6">
          <p className="font-sans text-lg text-white/45 line-through">{pack.normalValue}</p>
          <p className="mt-2 font-display text-5xl leading-none text-white">{pack.finalValue}</p>
          <p className="mt-2 font-sans text-[0.72rem] uppercase tracking-[0.16em] text-white/55">
            4 sessões
          </p>
        </div>
        <a
          href={createWhatsAppLink(message)}
          aria-label={`Tenho interesse no pacote de 4 sessões de ${pack.name}`}
          className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-white px-5 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-text transition duration-300 hover:-translate-y-0.5 hover:bg-sage-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.98]"
        >
          Quero esse pacote
        </a>
      </div>
    </motion.article>
  );
}
