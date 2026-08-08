import { LinkCard } from "@/components/LinkCard";
import { imageSlots } from "@/lib/assets";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const scheduleMessage = "Olá, Pamela! Vim pelo Instagram e gostaria de agendar meu horário.";
const mentorshipMessage =
  "Olá, Pamela! Vim pelo Instagram e quero saber mais sobre a Mentoria Individual.";

export function MainLinks() {
  return (
    <section className="px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pb-16" aria-label="Links principais">
      <div className="mx-auto max-w-[1040px]">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <LinkCard
            href={createWhatsAppLink(scheduleMessage)}
            title={["Marque seu", "horário"]}
            description="WhatsApp"
            ariaLabel="Marcar horário pelo WhatsApp"
            variant="schedule"
            imageSlot={imageSlots.schedule}
          />
          <LinkCard
            href="/catalogo"
            title={["Catálogo de", "procedimentos"]}
            description="Ver procedimentos"
            ariaLabel="Abrir catálogo de procedimentos"
            variant="catalog"
            imageSlot={imageSlots.catalog}
            delay={0.06}
          />
          <LinkCard
            href={createWhatsAppLink(mentorshipMessage)}
            title={["Mentoria", "individual"]}
            description="WhatsApp"
            ariaLabel="Saber mais sobre a mentoria individual pelo WhatsApp"
            variant="mentorship"
            imageSlot={imageSlots.hero}
            delay={0.12}
          />
          <LinkCard
            href={siteConfig.courseUrl}
            title={["Pele bonita", "sem segredos"]}
            description="Acessar curso"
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
