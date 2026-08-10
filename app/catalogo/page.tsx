import type { Metadata } from "next";
import { CatalogHeader } from "@/components/CatalogHeader";
import { FinalCatalogCta } from "@/components/FinalCatalogCta";
import { Footer } from "@/components/Footer";
import { PackageItem } from "@/components/PackageItem";
import { ProcedureAccordion } from "@/components/ProcedureAccordion";
import { pacotes, procedimentos } from "@/data/procedimentos";

export const metadata: Metadata = {
  title: "Catálogo de Procedimentos | Pamela Santos",
  description:
    "Conheça os procedimentos, tratamentos e valores de Pamela Santos Estética Avançada.",
  openGraph: {
    title: "Catálogo de Procedimentos | Pamela Santos",
    description:
      "Conheça os procedimentos, tratamentos e valores de Pamela Santos Estética Avançada.",
    url: "/catalogo"
  },
  twitter: {
    title: "Catálogo de Procedimentos | Pamela Santos",
    description:
      "Conheça os procedimentos, tratamentos e valores de Pamela Santos Estética Avançada."
  }
};

export default function CatalogoPage() {
  return (
    <main className="bg-background">
      <CatalogHeader />

      <section className="px-5 py-8 min-[390px]:px-6 sm:px-6 lg:px-8" aria-labelledby="lista">
        <div className="mx-auto max-w-[980px]">
          <div className="mb-7 flex items-end justify-between gap-5">
            <div>
              <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sage-dark">
                Tratamentos
              </p>
              <h2 id="lista" className="mt-3 font-display text-[2.7rem] font-medium text-text">
                Lista editorial
              </h2>
            </div>
          </div>

          <div className="border-t border-text/12">
            {procedimentos.map((procedure, index) => (
              <ProcedureAccordion key={procedure.id} procedure={procedure} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 min-[390px]:px-6 sm:px-6 lg:px-8" aria-labelledby="pacotes">
        <div className="mx-auto max-w-[980px]">
          <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-sage-dark">
            Pacotes
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[0.78fr_1fr] lg:gap-12">
            <div>
              <h2
                id="pacotes"
                className="font-display text-[3rem] font-medium leading-[0.9] text-text min-[390px]:text-[3.45rem] sm:text-[4.4rem]"
              >
                Protocolos de 4 sessões
              </h2>
              <p className="mt-6 max-w-[28rem] font-sans text-base leading-7 text-text/68">
                Protocolos com 4 sessões do mesmo procedimento e 20% OFF sobre o valor
                das sessões individuais.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {pacotes.map((pack, index) => (
                <PackageItem key={pack.id} pack={pack} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCatalogCta />
      <Footer />
    </main>
  );
}
