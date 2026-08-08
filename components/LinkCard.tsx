"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ImageSlot } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { ImageWithFallback } from "./ImageWithFallback";
import { LilyDecoration } from "./LilyDecoration";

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
  schedule: "bg-sage text-text",
  catalog: "bg-text text-white",
  mentorship: "bg-surface text-text",
  course: "bg-sage-dark text-white"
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

  const card = (
    <motion.div
      className={cn(
        "group relative flex min-h-[148px] overflow-hidden rounded-[8px] p-5 shadow-soft transition-colors duration-300 sm:min-h-[176px] sm:p-6",
        variantClasses[variant]
      )}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
    >
      {variant === "catalog" && imageSlot ? (
        <>
          <ImageWithFallback
            slot={imageSlot}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="absolute inset-0 rounded-[8px]"
            imageClassName="opacity-70"
          />
          <span className="absolute inset-0 bg-text/55" aria-hidden="true" />
        </>
      ) : null}

      {variant === "mentorship" ? (
        <LilyDecoration className="-right-12 -top-10 h-40 w-40 opacity-45" />
      ) : null}

      {variant !== "catalog" && imageSlot ? (
        <div className="absolute bottom-0 right-0 top-0 w-[43%] overflow-hidden rounded-l-[8px]">
          <ImageWithFallback
            slot={imageSlot}
            sizes="(min-width: 768px) 22vw, 42vw"
            className="h-full w-full"
          />
        </div>
      ) : null}

      <div
        className={cn(
          "relative z-10 flex min-h-full max-w-[68%] flex-col justify-between",
          variant === "catalog" && "max-w-[88%]",
          variant === "mentorship" && "max-w-[92%]"
        )}
      >
        <div>
          <h2 className="font-sans text-[1.72rem] font-semibold uppercase leading-[0.92] tracking-[0.02em] sm:text-[2.1rem]">
            {title.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
          <p
            className={cn(
              "mt-3 max-w-[15rem] font-sans text-sm leading-5",
              variant === "catalog" || variant === "course" ? "text-white/78" : "text-text/68"
            )}
          >
            {description}
          </p>
        </div>
        <span
          className={cn(
            "mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border transition duration-300 group-hover:translate-x-0.5",
            variant === "catalog" || variant === "course"
              ? "border-white/45 text-white"
              : "border-text/25 text-text"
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
