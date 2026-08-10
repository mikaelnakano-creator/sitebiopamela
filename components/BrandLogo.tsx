import Image from "next/image";
import { imageSlots } from "@/lib/assets";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "horizontal" | "stacked";
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export function BrandLogo({
  variant = "horizontal",
  priority = false,
  className,
  imageClassName
}: BrandLogoProps) {
  const slot = variant === "stacked" ? imageSlots.logoStacked : imageSlots.logo;

  return (
    <div className={cn("relative", className)}>
      <Image
        src={slot.src}
        alt={slot.alt}
        fill
        priority={priority}
        sizes={variant === "stacked" ? "180px" : "(min-width: 768px) 260px, 220px"}
        className={cn("object-contain", imageClassName)}
      />
    </div>
  );
}
