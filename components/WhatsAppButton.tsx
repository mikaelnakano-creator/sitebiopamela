import { ArrowUpRight } from "lucide-react";
import { createWhatsAppLink } from "@/lib/config";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  message: string;
  children: string;
  className?: string;
  ariaLabel?: string;
};

export function WhatsAppButton({ message, children, className, ariaLabel }: WhatsAppButtonProps) {
  return (
    <a
      href={createWhatsAppLink(message)}
      aria-label={ariaLabel || children}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-text px-5 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-sage-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.98]",
        className
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
    </a>
  );
}
