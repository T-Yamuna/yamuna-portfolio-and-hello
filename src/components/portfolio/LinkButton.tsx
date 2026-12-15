import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary: "bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover hover:-translate-y-0.5",
  outline:
    "border border-input bg-card text-foreground hover:border-ring hover:bg-accent hover:-translate-y-0.5",
} as const;

const sizes = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  icon: "size-11",
} as const;

export const buttonClasses = (
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
) => cn(base, variants[variant], sizes[size]);

/**
 * A link styled as a button. With an empty href it renders a clearly
 * disabled control instead, so the page never carries a broken link.
 */
export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  download = false,
  unavailableHint = "Link coming soon",
  label,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  external?: boolean;
  download?: boolean;
  unavailableHint?: string;
  /** Accessible name for icon-only buttons. */
  label?: string;
  className?: string;
}) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={label ? `${label} (${unavailableHint})` : undefined}
        title={unavailableHint}
        className={cn(
          base,
          sizes[size],
          "cursor-not-allowed border border-dashed border-input bg-muted text-muted-foreground",
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </a>
  );
}
