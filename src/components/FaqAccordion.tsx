import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-lg border bg-[#111116] overflow-hidden transition-colors",
              isOpen ? "border-primary/60" : "border-[#26262E]",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#181820]"
            >
              <span className="font-display font-semibold text-foreground">{item.q}</span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 transition-transform",
                  isOpen ? "rotate-180 text-primary" : "text-muted-foreground",
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#26262E] px-5 py-4 text-sm sm:text-base text-muted-foreground leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
