import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
  tone?: "dark" | "light";
};

export function BrandMark({ className, compact = false, tone = "dark" }: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <div className={cn("inline-flex flex-col", className)} aria-label="Pamela Santos Estética Avançada">
      <span
        className={cn(
          "font-sans uppercase tracking-[0.26em]",
          isLight ? "text-ivory" : "text-text",
          compact ? "text-[0.72rem]" : "text-[0.78rem]"
        )}
      >
        {siteConfig.name}
      </span>
      <span
        className={cn(
          "mt-1 font-display lowercase italic text-sage-dark",
          isLight && "text-sage-light",
          compact ? "text-lg leading-none" : "text-xl leading-none"
        )}
      >
        estética avançada
      </span>
    </div>
  );
}
