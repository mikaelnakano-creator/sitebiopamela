"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ImageSlot } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { ImageWithFallback } from "./ImageWithFallback";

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
  catalog: "border border-[rgba(114,133,127,0.12)] bg-ivory text-text",
  mentorship: "bg-graphite text-ivory",
  course: "border border-[rgba(198,165,102,0.30)] bg-surface text-text"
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
  const isCatalog = variant === "catalog";
  const isMentorship = variant === "mentorship";
  const hasSideImage = imageSlot && !isCatalog;

  const card = (
    <motion.div
      className={cn(
        "group relative min-h-[150px] overflow-hidden rounded-[26px] p-5 shadow-soft transition duration-300 sm:min-h-[170px] sm:p-6",
        variantClasses[variant]
      )}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
    >
      {isCatalog && imageSlot ? (
        <>
          <ImageWithFallback
            slot={imageSlot}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="absolute inset-0 rounded-[26px]"
            imageClassName="opacity-[0.42]"
          />
          <span
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(249,248,243,0.30)_0%,rgba(249,248,243,0.92)_74%)]"
            aria-hidden="true"
          />
        </>
      ) : null}

      {hasSideImage ? (
        <div
          className={cn(
            "absolute bottom-0 top-0 w-[44%] overflow-hidden",
            isMentorship ? "left-0 rounded-r-[26px]" : "right-0 rounded-l-[26px]"
          )}
        >
          <ImageWithFallback
            slot={imageSlot}
            sizes="(min-width: 768px) 22vw, 42vw"
            className="h-full w-full"
            imageClassName={cn(
              "opacity-[0.88]",
              variant === "course" && "opacity-[0.72]",
              isMentorship && "opacity-[0.82]"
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
          "relative z-10 flex min-h-[110px] max-w-[62%] flex-col justify-between sm:min-h-[122px]",
          isCatalog && "max-w-[82%] justify-end",
          isMentorship && "ml-[42%] max-w-[58%] items-end text-right",
          variant === "course" && "max-w-[63%]"
        )}
      >
        <div>
          <h2 className="font-sans text-[1.52rem] font-semibold uppercase leading-[0.92] tracking-[0.02em] min-[390px]:text-[1.68rem] sm:text-[2.05rem]">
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
