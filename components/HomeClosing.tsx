"use client";

import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const contactMessage = "Olá, Pamela! Vim pelo seu site e gostaria de mais informações.";

export function HomeClosing() {
  return (
    <section className="bg-graphite px-4 py-12 text-ivory sm:px-6 lg:px-8 lg:py-16">
      <Reveal className="mx-auto flex max-w-[1040px] flex-col items-center text-center">
        <BrandMark tone="light" className="items-center text-center" />

        <div className="mt-8 flex max-w-[26rem] items-start justify-center gap-3 text-left font-sans text-sm leading-6 text-[rgba(249,248,243,0.76)] sm:text-center sm:text-base">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} aria-hidden="true" />
          <address className="not-italic">
            <span className="block">{siteConfig.address.street}</span>
            <span className="block">
              {siteConfig.address.district} · {siteConfig.address.city}
            </span>
            <span className="block">{siteConfig.address.zip}</span>
          </address>
        </div>

        <div className="mt-9 grid w-full max-w-[25rem] grid-cols-1 gap-3 min-[390px]:grid-cols-2">
          <a
            href={createWhatsAppLink(contactMessage)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(249,248,243,0.24)] px-5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={siteConfig.instagram}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[rgba(249,248,243,0.24)] px-5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Instagram size={17} strokeWidth={1.8} aria-hidden="true" />
            Instagram
          </a>
        </div>
      </Reveal>
    </section>
  );
}
