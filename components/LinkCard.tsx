"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ImageSlot } from "@/lib/assets";
import { cn } from "@/lib/utils";

type LinkCardVariant = "schedule" | "catalog" | "mentorship" | "course";

type LinkCardProps = {
  href: string;
  title: string[];
  description: string;
  ariaLabel: string;
  variant: LinkCardVariant;
  imageSlot?: ImageSlot;
  delay?: number;
};

const variantClasses: Record<LinkCardVariant, string> = {
  schedule: "bg-sage-dark text-ivory",
  catalog:
    "border border-[rgba(114,133,127,0.16)] bg-[linear-gradient(135deg,#f9f8f3_0%,#e9ede3_100%)] text-text",
  mentorship: "bg-graphite text-ivory",
  course:
    "border border-[rgba(198,165,102,0.34)] bg-[linear-gradient(135deg,#ffffff_0%,#f4f2ec_100%)] text-text"
};

const descriptionClasses: Record<LinkCardVariant, string> = {
  schedule: "text-[rgba(249,248,243,0.72)]",
  catalog: "text-[rgba(56,55,53,0.62)]",
  mentorship: "text-[rgba(249,248,243,0.68)]",
  course: "text-sage-dark"
};

const arrowClasses: Record<LinkCardVariant, string> = {
  schedule: "border-[rgba(249,248,243,0.42)] text-ivory",
  catalog: "border-[rgba(56,55,53,0.22)] text-text",
  mentorship: "border-[rgba(249,248,243,0.36)] text-ivory",
  course: "border-[rgba(198,165,102,0.45)] text-text"
};

export function LinkCard({
  href,
  title,
  description,
  ariaLabel,
  variant,
  imageSlot,
  delay = 0
}: LinkCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isInternal = href.startsWith("/");
  const isMentorship = variant === "mentorship";
  const hasImage = Boolean(imageSlot);

  const card = (
    <motion.div
      className={cn(
        "group relative min-h-[154px] overflow-hidden rounded-[26px] p-5 shadow-soft transition duration-300 sm:min-h-[172px] sm:p-6",
        variantClasses[variant]
      )}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
    >
      {hasImage && imageSlot ? (
        <div
          className={cn(
            "pointer-events-none absolute bottom-0 top-0 w-[48%] overflow-visible",
            isMentorship ? "left-0" : "right-0"
          )}
        >
          <Image
            src={imageSlot.src}
            alt=""
            fill
            sizes="(min-width: 768px) 24vw, 48vw"
            className={cn(
              "object-contain object-bottom",
              isMentorship
                ? "origin-bottom-left -translate-x-[10%] scale-[1.18]"
                : "origin-bottom-right translate-x-[7%] scale-[1.16]"
            )}
          />
        </div>
      ) : null}

      {variant === "schedule" ? (
        <span
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(114,133,127,1)_0%,rgba(114,133,127,0.94)_56%,rgba(114,133,127,0.25)_100%)]"
          aria-hidden="true"
        />
      ) : null}

      {isMentorship ? (
        <span
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(38,38,37,0.16)_0%,rgba(38,38,37,0.88)_44%,rgba(38,38,37,1)_100%)]"
          aria-hidden="true"
        />
      ) : null}

      {variant === "course" ? (
        <span
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.90)_58%,rgba(255,255,255,0.18)_100%)]"
          aria-hidden="true"
        />
      ) : null}

      <div
        className={cn(
          "relative z-10 flex min-h-[112px] flex-col justify-between sm:min-h-[124px]",
          hasImage ? "max-w-[58%]" : "max-w-none",
          isMentorship && "ml-[40%] max-w-[60%] items-end text-right"
        )}
      >
        <div>
          <h2 className="font-sans text-[1.5rem] font-semibold uppercase leading-[0.92] tracking-[0.02em] min-[390px]:text-[1.66rem] sm:text-[2.05rem]">
            {title.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
          <p
            className={cn(
              "mt-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em]",
              descriptionClasses[variant]
            )}
          >
            {description}
          </p>
        </div>
        <span
          className={cn(
            "mt-5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 group-hover:translate-x-0.5 sm:h-10 sm:w-10",
            arrowClasses[variant]
          )}
          aria-hidden="true"
        >
          <ArrowUpRight size={17} strokeWidth={1.8} />
        </span>
      </div>
    </motion.div>
  );

  if (isInternal) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        {card}
      </Link>
    );
  }

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      {card}
    </a>
  );
}
