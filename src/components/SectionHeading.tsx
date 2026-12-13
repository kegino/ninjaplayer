import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn(center ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-md border border-[#26262E] bg-[#111116] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent",
            center && "mx-auto",
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
