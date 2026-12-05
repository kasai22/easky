"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface WorkFilter {
  id: string;
  label: string;
  count: number;
}

/**
 * Category filter for the work index. Cards are rendered on the server and
 * passed in as `items`; this component only decides which are shown.
 * Filters with no projects are never rendered (PRD §5.5).
 */
export function WorkGrid({ filters, items }: { filters: WorkFilter[]; items: Array<{ slug: string; category: string; node: ReactNode }> }) {
  const [active, setActive] = useState("all");
  const reduceMotion = useReducedMotion();
  const visible = useMemo(() => (active === "all" ? items : items.filter((i) => i.category === active)), [active, items]);
  const usable = filters.filter((f) => f.count > 0);

  return (
    <div>
      {usable.length > 1 && (
        <div className="mb-12 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          {[{ id: "all", label: "All work", count: items.length }, ...usable].map((f) => {
            const selected = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(f.id)}
                className={cn(
                  "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                  selected ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-ink-soft hover:border-ink/40",
                )}
              >
                {f.label}
                <span className={cn("font-mono text-[0.68rem]", selected ? "text-white/60" : "text-muted")}>{f.count}</span>
              </button>
            );
          })}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <motion.ul layout={!reduceMotion} className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item) => (
            <motion.li
              key={item.slug}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {item.node}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
