import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "plain",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "plain" | "butter";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-20 py-20 sm:py-24", tone === "butter" && "bg-butter")}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-deep">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
            {title}
          </h2>
          <span className="mt-5 block h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
          {intro ? <p className="mt-5 text-base leading-relaxed text-muted-foreground">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-gold-deep">
      {children}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
      {children}
    </span>
  );
}
