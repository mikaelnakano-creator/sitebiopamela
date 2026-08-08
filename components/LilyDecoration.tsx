import { cn } from "@/lib/utils";

type LilyDecorationProps = {
  className?: string;
};

export function LilyDecoration({ className }: LilyDecorationProps) {
  return (
    <div className={cn("lily-decoration pointer-events-none absolute", className)} aria-hidden="true">
      <span className="lily-petal lily-petal-one" />
      <span className="lily-petal lily-petal-two" />
      <span className="lily-petal lily-petal-three" />
      <span className="lily-stem" />
    </div>
  );
}
