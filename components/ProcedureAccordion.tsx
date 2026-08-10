"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { Procedure } from "@/data/procedimentos";
import { createWhatsAppLink } from "@/lib/config";
import { cn } from "@/lib/utils";

type ProcedureAccordionProps = {
  procedure: Procedure;
  index: number;
};

export function ProcedureAccordion({ procedure, index }: ProcedureAccordionProps) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const message = `Olá, Pamela! Vim pelo catálogo e gostaria de saber mais sobre ${procedure.messageName}.`;
  const hasIncluded = Boolean(procedure.included?.length);
  const ctaLabel =
    procedure.name.length > 24 ? "Agendar pelo WhatsApp" : `Agendar ${procedure.name}`;

  return (
    <motion.article
      className={cn(
        "border-b border-text/12 transition-colors duration-300",
        open && "bg-[#F1EFE8]"
      )}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.025, 0.16), ease: "easeOut" }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${procedure.id}-content`}
        onClick={() => setOpen((current) => !current)}
        className="group grid min-h-[78px] w-full grid-cols-[1fr_auto] items-center gap-4 px-3 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold min-[390px]:px-4"
      >
        <span>
          <span className="block font-display text-[1.72rem] font-medium leading-[0.98] text-text min-[390px]:text-[1.95rem]">
            {procedure.name}
          </span>
          {procedure.badge ? (
            <span className="mt-2 block font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage-dark">
              {procedure.badge}
            </span>
          ) : null}
        </span>

        <span className="flex items-center gap-3">
          <span className="whitespace-nowrap font-sans text-sm font-semibold text-text/70">
            {procedure.price || "Consulte"}
          </span>
          <span className="text-sage-dark transition group-hover:text-text">
            {open ? (
              <Minus size={17} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Plus size={17} strokeWidth={1.5} aria-hidden="true" />
            )}
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`${procedure.id}-content`}
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-7 pr-2 min-[390px]:px-4">
              <span className="mb-5 block h-px w-10 bg-gold/80" aria-hidden="true" />
              <p className="max-w-[43rem] font-sans text-[0.94rem] leading-7 text-text/68">
                {procedure.description}
              </p>

              {procedure.highlight ? (
                <p className="mt-4 max-w-[38rem] border-l border-gold pl-4 font-sans text-sm leading-6 text-text/70">
                  {procedure.highlight}
                </p>
              ) : null}

              {hasIncluded ? (
                <div className="mt-5">
                  <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sage-dark">
                    {procedure.includedTitle}
                  </p>
                  <ul className="mt-3 grid gap-x-6 gap-y-2 font-sans text-sm leading-6 text-text/65 min-[430px]:grid-cols-2">
                    {procedure.included?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <a
                href={createWhatsAppLink(message)}
                aria-label={`Agendar ${procedure.messageName} pelo WhatsApp`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-sage-dark transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {ctaLabel}
                <ArrowRight size={16} strokeWidth={1.55} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
