import type { Metadata } from "next";
import { CatalogHeader } from "@/components/CatalogHeader";
import { FinalCatalogCta } from "@/components/FinalCatalogCta";
import { Footer } from "@/components/Footer";
import { PackageCard } from "@/components/PackageCard";
import { ProcedureCard } from "@/components/ProcedureCard";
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
    <main>
      <CatalogHeader />

      <section className="px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="procedimentos">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-sage-dark">
                Tratamentos
              </p>
              <h2 id="procedimentos" className="mt-2 font-display text-4xl text-text sm:text-5xl">
                Procedimentos
              </h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {procedimentos.map((procedure, index) => (
              <ProcedureCard key={procedure.id} procedure={procedure} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="pacotes">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 max-w-[40rem]">
            <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Pacotes
            </p>
            <h2
              id="pacotes"
              className="mt-3 font-sans text-[2.15rem] font-semibold uppercase leading-[0.9] tracking-[0.02em] text-text sm:text-5xl"
            >
              Pacotes
              <span className="block text-sage-dark">4 sessões</span>
            </h2>
            <p className="mt-5 font-sans text-base leading-7 text-text/70">
              Protocolos com 4 sessões do mesmo procedimento e 20% OFF sobre o
              valor das sessões individuais.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pacotes.map((pack, index) => (
              <PackageCard key={pack.id} pack={pack} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FinalCatalogCta />
      <Footer />
    </main>
  );
}
