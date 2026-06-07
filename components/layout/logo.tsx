import { Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/content";

interface LogoProps {
  /** Render light text for dark backgrounds. */
  inverted?: boolean;
  className?: string;
}

/**
 * Brand lockup: a golf-flag mark (nodding to the "caddie" positioning)
 * paired with the company wordmark.
 */
export function Logo({ inverted = false, className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg shadow-sm",
          inverted ? "bg-gold-400 text-navy-950" : "bg-primary text-white",
        )}
        aria-hidden
      >
        <Flag className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-lg font-semibold tracking-tight",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          {SITE.shortName} Staffing
        </span>
        <span
          className={cn(
            "text-[0.65rem] font-medium uppercase tracking-[0.22em]",
            inverted ? "text-gold-300" : "text-muted-foreground",
          )}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
