"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Accessible accordion (FR-012). Answers are always present in the HTML for
 * search engines and no-JS visitors; collapsed panels are made `inert`.
 * Height animates with a CSS grid-rows transition.
 */
export function Accordion({ items, tone = "light", defaultOpen }: { items: AccordionItem[]; tone?: "light" | "dark"; defaultOpen?: string }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpen ? [defaultOpen] : []));
  const uid = useId();
  const dark = tone === "dark";

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className={cn("border-t", dark ? "border-white/10" : "border-line")}>
      {items.map((item, i) => {
        const isOpen = open.has(item.id);
        const buttonId = `${uid}-btn-${i}`;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={item.id} className={cn("border-b", dark ? "border-white/10" : "border-line")}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium transition-colors",
                  dark ? "text-white hover:text-accent-2" : "text-ink hover:text-accent",
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span className={cn("font-mono text-xs", dark ? "text-muted-dark" : "text-muted")}>{String(i + 1).padStart(2, "0")}</span>
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isOpen ? "rotate-45 border-accent bg-accent text-white" : dark ? "border-white/20" : "border-line-strong group-hover:border-accent",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn("grid transition-[grid-template-rows,opacity] duration-400 ease-[var(--ease-out-soft)]", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
            >
              <div className="overflow-hidden">
                <p className={cn("max-w-3xl pr-12 pb-7 pl-9 leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
