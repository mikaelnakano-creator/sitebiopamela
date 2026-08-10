import { ArrowRight } from "lucide-react";
import { createWhatsAppLink } from "@/lib/config";

const finalMessage =
  "Olá, Pamela! Vim pelo catálogo de procedimentos e gostaria de saber qual tratamento é mais indicado para mim.";

export function FinalCatalogCta() {
  return (
    <section className="px-5 py-20 min-[390px]:px-6 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[780px] border-t border-text/12 pt-12">
        <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sage-dark">
          Não sabe por onde começar?
        </p>
        <h2 className="mt-5 max-w-[38rem] font-display text-[2.7rem] font-medium leading-[0.92] text-text min-[390px]:text-[3.15rem] sm:text-[4.1rem]">
          Converse comigo para entender qual cuidado faz mais sentido para sua pele.
        </h2>
        <a
          href={createWhatsAppLink(finalMessage)}
          aria-label="Falar com Pamela pelo WhatsApp"
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-sans text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-sage-dark transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          Falar com Pamela
          <ArrowRight size={16} strokeWidth={1.55} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
