import { BrandMark } from "@/components/BrandMark";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const footerMessage = "Olá, Pamela! Vim pelo Instagram e gostaria de falar com você.";

export function Footer() {
  return (
    <footer className="px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-t border-text/12 pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <BrandMark compact />
          <p className="mt-4 font-display text-2xl italic text-sage-dark">beleza com propósito</p>
        </div>
        <nav className="flex flex-wrap gap-4 font-sans text-sm uppercase tracking-[0.16em] text-text/70">
          {siteConfig.instagram ? (
            <a
              href={siteConfig.instagram}
              className="transition hover:text-sage-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Instagram
            </a>
          ) : (
            <span>Instagram</span>
          )}
          <a
            href={createWhatsAppLink(footerMessage)}
            className="transition hover:text-sage-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
