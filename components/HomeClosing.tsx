"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { createWhatsAppLink, siteConfig } from "@/lib/config";

const contactMessage = "Olá, Pamela! Vim pelo seu site e gostaria de mais informações.";

export function HomeClosing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="bg-sage-dark px-5 py-12 text-ivory min-[390px]:px-6 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto max-w-[620px]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <address className="font-sans text-[0.86rem] leading-7 text-ivory/82 not-italic">
          <span className="block whitespace-nowrap">
            {siteConfig.address.street} - {siteConfig.address.district}
          </span>
          <span className="block whitespace-nowrap">
            {siteConfig.address.city}, {siteConfig.address.zip}
          </span>
        </address>

        <nav className="mt-9 border-t border-ivory/18 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.2em]">
          <a
            href={createWhatsAppLink(contactMessage)}
            className="group flex min-h-[52px] items-center justify-between border-b border-ivory/18 text-ivory transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            WhatsApp
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href={siteConfig.instagram}
            className="group flex min-h-[52px] items-center justify-between border-b border-ivory/18 text-ivory transition hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Instagram
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>
      </motion.div>
    </footer>
  );
}
