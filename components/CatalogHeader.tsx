import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function CatalogHeader() {
  return (
    <header className="px-5 pb-10 pt-6 min-[390px]:px-6 sm:px-6 lg:px-8 lg:pb-16">
      <div className="mx-auto max-w-[980px]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-sage-dark transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <ArrowLeft size={17} strokeWidth={1.55} aria-hidden="true" />
          Voltar
        </Link>

        <div className="mt-10">
          <BrandLogo className="h-[38px] w-[180px] sm:h-[44px] sm:w-[220px]" />
        </div>

        <div className="mt-12 max-w-[44rem]">
          <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-sage-dark">
            Catálogo
          </p>
          <h1 className="mt-4 max-w-full font-display text-[2.32rem] font-medium uppercase leading-[0.9] text-text min-[390px]:text-[2.45rem] min-[430px]:text-[2.7rem] sm:text-[5.2rem] lg:text-[5.8rem]">
            Procedimentos
          </h1>
          <p className="mt-7 max-w-[32rem] font-sans text-[1rem] leading-7 text-text/68 sm:text-lg sm:leading-8">
            Tratamentos personalizados, pensados de acordo com as necessidades de
            cada pele.
          </p>
        </div>
      </div>
    </header>
  );
}
