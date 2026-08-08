import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
};

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <div className={cn("inline-flex flex-col", className)} aria-label="Pamela Santos Estética Avançada">
      <span
        className={cn(
          "font-sans uppercase tracking-[0.26em] text-text",
          compact ? "text-[0.72rem]" : "text-[0.78rem]"
        )}
      >
        {siteConfig.name}
      </span>
      <span
        className={cn(
          "mt-1 font-display lowercase italic text-sage-dark",
          compact ? "text-lg leading-none" : "text-xl leading-none"
        )}
      >
        estética avançada
      </span>
    </div>
  );
}
