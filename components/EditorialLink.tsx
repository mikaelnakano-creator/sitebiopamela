"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type EditorialLinkProps = {
  href: string;
  title: string;
  description: string;
  ariaLabel: string;
  delay?: number;
};

export function EditorialLink({
  href,
  title,
  description,
  ariaLabel,
  delay = 0
}: EditorialLinkProps) {
  const shouldReduceMotion = useReducedMotion();
  const isInternal = href.startsWith("/");
  const className =
    "group flex min-h-[86px] items-center justify-between gap-4 border-b border-text/10 py-4 transition-colors hover:border-sage-dark/26 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

  const content = (
    <motion.div
      className="flex w-full items-center justify-between gap-4"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      <span>
        <span className="block font-display text-[1.66rem] font-medium leading-none text-text min-[390px]:text-[1.86rem]">
          {title}
        </span>
        <span className="mt-2 block font-sans text-[0.77rem] leading-5 text-text/56">
          {description}
        </span>
      </span>
      <ArrowUpRight
        size={20}
        strokeWidth={1.45}
        aria-hidden="true"
        className="shrink-0 text-sage-dark transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </motion.div>
  );

  if (isInternal) {
    return (
      <Link href={href} aria-label={ariaLabel} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} aria-label={ariaLabel} className={className}>
      {content}
    </a>
  );
}
