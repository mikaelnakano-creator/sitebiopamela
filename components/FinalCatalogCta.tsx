import { WhatsAppButton } from "@/components/WhatsAppButton";
import { LilyDecoration } from "@/components/LilyDecoration";

const finalMessage =
  "Olá, Pamela! Vim pelo catálogo de procedimentos e gostaria de saber qual tratamento é mais indicado para mim.";

export function FinalCatalogCta() {
  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[8px] bg-sage-light px-5 py-10 sm:px-8 lg:px-12">
        <LilyDecoration className="-right-10 -top-12 h-52 w-52 opacity-45" />
        <div className="relative max-w-[39rem]">
          <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-sage-dark">
            orientação personalizada
          </p>
          <h2 className="mt-5 font-sans text-[2rem] font-semibold uppercase leading-[0.92] tracking-[0.02em] text-text sm:text-5xl">
            Ainda não sabe
            <span className="block">qual procedimento</span>
            <span className="block">escolher?</span>
          </h2>
          <p className="mt-5 max-w-[28rem] font-sans text-base leading-7 text-text/72">
            Fale com Pamela e descubra qual cuidado faz mais sentido para você.
          </p>
          <WhatsAppButton
            message={finalMessage}
            ariaLabel="Falar com Pamela pelo WhatsApp"
            className="mt-8 w-full sm:w-auto"
          >
            Falar com Pamela
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
