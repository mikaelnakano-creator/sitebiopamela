import { LinkCard } from "@/components/LinkCard";
import { imageSlots } from "@/lib/assets";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const scheduleMessage = "Olá, Pamela! Vim pelo Instagram e gostaria de agendar meu horário.";
const mentorshipMessage =
  "Olá, Pamela! Vim pelo Instagram e quero saber mais sobre a Mentoria Individual.";

export function MainLinks() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="links-principais">
      <div className="mx-auto max-w-6xl">
        <p
          id="links-principais"
          className="mb-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-sage-dark"
        >
          Escolha seu próximo cuidado
        </p>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <LinkCard
            href={createWhatsAppLink(scheduleMessage)}
            title={["Marque seu", "horário"]}
            description="Atendimento personalizado para cuidar de você."
            ariaLabel="Marcar horário pelo WhatsApp"
            variant="schedule"
            imageSlot={imageSlots.schedule}
          />
          <LinkCard
            href="/catalogo"
            title={["Catálogo de", "procedimentos"]}
            description="Conheça os tratamentos, valores e condições."
            ariaLabel="Abrir catálogo de procedimentos"
            variant="catalog"
            imageSlot={imageSlots.catalog}
            delay={0.06}
          />
          <LinkCard
            href={createWhatsAppLink(mentorshipMessage)}
            title={["Mentoria", "individual"]}
            description="Acompanhamento individual com Pamela Santos."
            ariaLabel="Saber mais sobre a mentoria individual pelo WhatsApp"
            variant="mentorship"
            delay={0.12}
          />
          <LinkCard
            href={siteConfig.courseUrl}
            title={["Pele bonita", "sem segredos"]}
            description="Aprenda a cuidar melhor da sua pele."
            ariaLabel="Acessar Pele Bonita Sem Segredos"
            variant="course"
            imageSlot={imageSlots.course}
            delay={0.18}
          />
        </div>
      </div>
    </section>
  );
}
