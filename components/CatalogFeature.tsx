"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { imageSlots } from "@/lib/assets";

export function CatalogFeature() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      href="/catalogo"
      aria-label="Abrir catalogo de procedimentos"
      className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <motion.div
        className="group relative min-h-[224px] overflow-hidden rounded-[6px] border border-sage-dark/8 bg-sage-light p-6 text-text transition-colors hover:bg-[#c9d7c2]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
      >
        <div className="relative z-10 max-w-[62%]">
          <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-sage-dark">
            Catálogo
          </p>
          <h2 className="mt-4 whitespace-nowrap font-display text-[2.05rem] font-medium leading-[0.92] text-text min-[390px]:text-[2.2rem] min-[430px]:text-[2.4rem]">
            Procedimentos
          </h2>
          <p className="mt-5 inline-flex items-center gap-2 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.15em] text-sage-dark">
            Conheça os tratamentos
            <ArrowRight
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className="transition group-hover:translate-x-1"
            />
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-0 right-[-10%] top-0 w-[44%] min-[390px]:right-[-11%] min-[390px]:w-[46%] min-[430px]:right-[-12%] min-[430px]:w-[47%]">
          <Image
            src={imageSlots.scheduleCutout.src}
            alt=""
            fill
            sizes="(min-width: 768px) 260px, 46vw"
            className="object-contain object-bottom"
          />
        </div>
      </motion.div>
    </Link>
  );
}
