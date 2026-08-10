"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ProcedurePackage } from "@/data/procedimentos";
import { createWhatsAppLink } from "@/lib/config";

type PackageItemProps = {
  pack: ProcedurePackage;
  index: number;
};

export function PackageItem({ pack, index }: PackageItemProps) {
  const shouldReduceMotion = useReducedMotion();
  const message = `Olá, Pamela! Vim pelo catálogo e tenho interesse no pacote de 4 sessões de ${pack.name}.`;

  return (
    <motion.article
      className="rounded-[8px] border border-sage-dark/10 bg-sage-light p-5"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.035, 0.16), ease: "easeOut" }}
    >
      <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sage-dark">
        20% OFF
      </p>
      <h3 className="mt-4 font-display text-[2.1rem] font-medium leading-[0.95] text-text">
        {pack.name}
      </h3>
      <div className="mt-5 grid grid-cols-[1fr_auto] items-end gap-4 border-t border-sage-dark/14 pt-4">
        <div className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-text/58">
          <p>{pack.calculation}</p>
          <p className="mt-2 line-through">{pack.normalValue}</p>
        </div>
        <p className="font-display text-[2.25rem] leading-none text-text">{pack.finalValue}</p>
      </div>
      <a
        href={createWhatsAppLink(message)}
        aria-label={`Tenho interesse no pacote de 4 sessoes de ${pack.name}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage-dark transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        Tenho interesse
        <ArrowRight size={15} strokeWidth={1.55} aria-hidden="true" />
      </a>
    </motion.article>
  );
}
