"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { Procedure } from "@/data/procedimentos";
import { createWhatsAppLink } from "@/lib/config";
import { cn } from "@/lib/utils";

type ProcedureCardProps = {
  procedure: Procedure;
  index: number;
};

export function ProcedureCard({ procedure, index }: ProcedureCardProps) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const message = `Olá, Pamela! Vim pelo catálogo e gostaria de saber mais sobre ${procedure.messageName}.`;
  const hasIncluded = Boolean(procedure.included?.length);

  return (
    <motion.article
      className="relative flex min-h-[320px] flex-col overflow-hidden rounded-[8px] border border-text/10 bg-surface p-5 shadow-soft sm:p-6"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.035, 0.2), ease: "easeOut" }}
    >
      <div className="absolute right-5 top-5 h-px w-14 bg-gold/70" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="max-w-[15rem] font-display text-3xl font-medium leading-[0.95] text-text sm:text-4xl">
          {procedure.name}
        </h2>
        {procedure.badge ? (
          <span className="rounded-full border border-sage-dark/25 px-3 py-1 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-sage-dark">
            {procedure.badge}
          </span>
        ) : null}
      </div>

      <p className="mt-5 font-sans text-sm leading-6 text-text/68">{procedure.description}</p>

      {procedure.highlight ? (
        <p className="mt-4 rounded-[8px] bg-sage-light/55 px-4 py-3 font-sans text-sm leading-6 text-text/75">
          {procedure.highlight}
        </p>
      ) : null}

      {hasIncluded ? (
        <div className="mt-4">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${procedure.id}-included`}
            onClick={() => setOpen((current) => !current)}
            className="flex min-h-11 w-full items-center justify-between rounded-[8px] border border-text/12 px-4 py-2 font-sans text-sm font-semibold text-text transition hover:border-sage-dark/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {procedure.includedTitle}
            {open ? (
              <Minus size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Plus size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
          <AnimatePresence initial={false}>
            {open ? (
              <motion.ul
                id={`${procedure.id}-included`}
                className="grid gap-2 px-2 pt-4 font-sans text-sm text-text/70 sm:grid-cols-2"
                initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {procedure.included?.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}

      <div className="mt-auto pt-7">
        <div className="mb-4">
          <p
            className={cn(
              "font-display text-4xl leading-none",
              procedure.price ? "text-text" : "text-sage-dark"
            )}
          >
            {procedure.price || "Consulte valor"}
          </p>
          {procedure.priceNote ? (
            <p className="mt-1 font-sans text-[0.72rem] uppercase tracking-[0.16em] text-text/45">
              {procedure.priceNote}
            </p>
          ) : null}
        </div>
        <a
          href={createWhatsAppLink(message)}
          aria-label={`Agendar ${procedure.messageName} pelo WhatsApp`}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-[8px] bg-text px-5 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-sage-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.98]"
        >
          Quero agendar
        </a>
      </div>
    </motion.article>
  );
}
