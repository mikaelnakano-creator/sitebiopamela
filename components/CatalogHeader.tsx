import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function CatalogHeader() {
  return (
    <header className="relative overflow-hidden px-4 pb-8 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-[8px] px-1 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-sage-dark transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" />
          Voltar
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-gold">
              Pamela Santos
            </p>
            <h1 className="mt-4 max-w-[46rem] font-display text-[2.95rem] font-medium uppercase leading-[0.84] text-text sm:text-[5rem] lg:text-[7rem]">
              Catálogo de
              <span className="block italic text-sage-dark">procedimentos</span>
            </h1>
          </div>
          <div className="max-w-[30rem] lg:justify-self-end">
            <BrandMark compact />
            <p className="mt-6 font-sans text-base leading-7 text-text/70 sm:text-lg">
              Tratamentos pensados para valorizar sua beleza com técnica, cuidado e
              naturalidade.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
