"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CatalogFeature } from "@/components/CatalogFeature";
import { EditorialLink } from "@/components/EditorialLink";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const scheduleMessage = "Olá, Pamela! Vim pelo Instagram e gostaria de agendar meu horário.";
const mentorshipMessage =
  "Olá, Pamela! Vim pelo Instagram e quero saber mais sobre a Mentoria Individual.";

export function MainLinks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="px-5 pb-10 pt-7 min-[390px]:px-6 sm:px-6 lg:px-8"
      aria-label="Links principais"
    >
      <div className="mx-auto max-w-[620px]">
        <motion.a
          href={createWhatsAppLink(scheduleMessage)}
          aria-label="Agendar horario pelo WhatsApp"
          className="group flex min-h-[66px] items-center justify-between rounded-[5px] bg-sage-dark px-6 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ivory transition hover:bg-[#5f716b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.99] min-[390px]:px-7"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.48, ease: "easeOut" }}
        >
          Agendar horário
          <ArrowRight
            size={18}
            strokeWidth={1.55}
            aria-hidden="true"
            className="transition group-hover:translate-x-1"
          />
        </motion.a>

        <div className="mt-4">
          <CatalogFeature />
        </div>

        <nav className="mt-4" aria-label="Outros acessos">
          <EditorialLink
            href={createWhatsAppLink(mentorshipMessage)}
            title="Mentoria individual"
            description="Atendimento individual para profissionais"
            ariaLabel="Saber mais sobre a mentoria individual pelo WhatsApp"
            delay={0.14}
          />
          <EditorialLink
            href={siteConfig.courseUrl}
            title="Pele bonita sem segredos"
            description="Curso online de cuidados com a pele"
            ariaLabel="Acessar Pele Bonita Sem Segredos"
            delay={0.2}
          />
        </nav>
      </div>
    </section>
  );
}
