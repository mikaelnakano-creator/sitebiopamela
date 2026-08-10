import { ArrowUpRight } from "lucide-react";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const footerMessage = "Olá, Pamela! Vim pelo Instagram e gostaria de falar com você.";

export function Footer() {
  return (
    <footer className="bg-sage-dark px-5 py-10 text-ivory min-[390px]:px-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[980px]">
        <address className="font-sans text-[0.86rem] leading-7 text-ivory/82 not-italic">
          <span className="block whitespace-nowrap">
            {siteConfig.address.street} - {siteConfig.address.district}
          </span>
          <span className="block whitespace-nowrap">
            {siteConfig.address.city}, {siteConfig.address.zip}
          </span>
        </address>

        <nav className="mt-8 grid max-w-[22rem] gap-0 border-t border-ivory/18 font-sans text-[0.74rem] font-semibold uppercase tracking-[0.2em]">
          <a
            href={createWhatsAppLink(footerMessage)}
            className="group flex min-h-[50px] items-center justify-between border-b border-ivory/18 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            WhatsApp
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href={siteConfig.instagram}
            className="group flex min-h-[50px] items-center justify-between border-b border-ivory/18 transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Instagram
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>
      </div>
    </footer>
  );
}
