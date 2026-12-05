"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Stage } from "@/types/content";

export interface StageZone {
  label: string;
  /** Inclusive, zero-based stage indexes. */
  from: number;
  to: number;
  tone: "accent" | "accent-2";
}

interface StageExplorerProps {
  stages: Stage[];
  label: string;
  layout?: "rail" | "stack";
  tone?: "light" | "dark";
  zones?: StageZone[];
  className?: string;
}

/**
 * Accessible interactive stage diagram (WAI-ARIA tabs pattern).
 * Every stage label is always visible; selecting one reveals its explanation
 * and deliverables. Works with mouse, touch and keyboard (arrows/Home/End).
 */
export function StageExplorer({ stages, label, layout = "rail", tone = "light", zones, className }: StageExplorerProps) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dark = tone === "dark";
  const current = stages[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = stages.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  const panel = (
    <div
      role="tabpanel"
      id={`${uid}-panel`}
      aria-labelledby={`${uid}-tab-${active}`}
      tabIndex={0}
      className={cn(
        "relative min-h-[15rem] overflow-hidden rounded-[var(--radius-card)] border p-6 sm:p-8",
        dark ? "border-white/10 bg-night-2" : "border-line bg-white",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className={cn("font-mono text-xs", dark ? "text-accent-2" : "text-accent")}>
              {current.index} / {String(stages.length).padStart(2, "0")}
            </span>
            {current.meta && (
              <span className={cn("rounded-full px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider", dark ? "bg-white/5 text-muted-dark" : "bg-canvas text-muted")}>
                {current.meta}
              </span>
            )}
          </div>
          <h3 className={cn("mt-4 text-h3 font-semibold", dark ? "text-white" : "text-ink")}>{current.title}</h3>
          <p className={cn("mt-3 max-w-xl leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{current.description}</p>
          {current.deliverables && (
            <div className="mt-6">
              <p className={cn("eyebrow mb-3", dark ? "text-muted-dark" : "text-muted")}>Deliverables</p>
              <ul className="flex flex-wrap gap-2">
                {current.deliverables.map((d) => (
                  <li
                    key={d}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm",
                      dark ? "border border-white/10 bg-white/5 text-white/90" : "border border-line bg-canvas text-ink-soft",
                    )}
                  >
                    <Check aria-hidden="true" className={cn("size-3.5", dark ? "text-accent-2" : "text-accent")} />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );

  if (layout === "stack") {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-8", className)}>
        <div role="tablist" aria-label={label} aria-orientation="vertical" className="relative flex flex-col lg:col-span-6">
          {stages.map((stage, i) => {
            const selected = i === active;
            return (
              <div key={stage.id} role="presentation" className="relative">
                {i > 0 && (
                  <div aria-hidden="true" className="flex h-5 justify-center">
                    <svg width="2" height="20" className="overflow-visible">
                      <line x1="1" y1="0" x2="1" y2="20" className={cn("flow-line", dark ? "stroke-white/25" : "stroke-ink/20")} strokeWidth="1.5" />
                    </svg>
                  </div>
                )}
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${uid}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-[var(--radius-frame)] border px-5 py-4 text-left transition-[border-color,background-color,transform] duration-300",
                    dark
                      ? selected
                        ? "border-accent-2/70 bg-accent/20"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      : selected
                        ? "border-accent bg-tint"
                        : "border-line bg-white hover:border-ink/25",
                    selected && "lg:translate-x-2",
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-md font-mono text-xs font-medium transition-colors",
                        selected ? "bg-accent text-white" : dark ? "bg-white/10 text-white/70" : "bg-canvas text-muted",
                      )}
                    >
                      {stage.index}
                    </span>
                    <span>
                      <span className={cn("block font-semibold", dark ? "text-white" : "text-ink")}>{stage.label}</span>
                      {stage.meta && <span className={cn("mt-0.5 block font-mono text-[0.7rem] uppercase tracking-wider", dark ? "text-muted-dark" : "text-muted")}>{stage.meta}</span>}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn("size-2 rounded-full transition-all", selected ? "scale-125 bg-accent animate-pulse-soft" : dark ? "bg-white/20" : "bg-line-strong")}
                  />
                </button>
              </div>
            );
          })}
        </div>
        <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start">{panel}</div>
      </div>
    );
  }

  /* Rail layout: horizontal on desktop, vertical list on small screens. */
  const progress = stages.length > 1 ? active / (stages.length - 1) : 0;
  return (
    <div className={className}>
      {zones && (
        <div aria-hidden="true" className="mb-4 hidden gap-x-2 gap-y-2 lg:grid" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
          {zones.map((zone, zi) => (
            <div
              key={zone.label}
              className={cn(
                "flex h-8 items-center rounded-md px-3 font-mono text-[0.68rem] uppercase tracking-[0.14em]",
                zone.tone === "accent" ? (dark ? "bg-accent/25 text-white" : "bg-accent/10 text-accent-deep") : dark ? "bg-accent-2/15 text-accent-2" : "bg-accent-2/20 text-ink-soft",
              )}
              style={{ gridColumn: `${zone.from + 1} / ${zone.to + 2}`, gridRow: zi + 1 }}
            >
              {zone.label}
            </div>
          ))}
        </div>
      )}

      <div className="relative">
        {/* Connector track (desktop) */}
        <div aria-hidden="true" className="absolute top-6 right-[calc(50%/var(--n))] left-[calc(50%/var(--n))] hidden h-px lg:block" style={{ ["--n" as string]: stages.length }}>
          <div className={cn("absolute inset-0", dark ? "bg-white/15" : "bg-line-strong")} />
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent"
            initial={false}
            animate={{ width: `${progress * 100}%` }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {/* Connector track (mobile) */}
        <div aria-hidden="true" className={cn("absolute top-6 bottom-6 left-6 w-px lg:hidden", dark ? "bg-white/15" : "bg-line-strong")} />

        <div
          role="tablist"
          aria-label={label}
          className="relative flex flex-col gap-3 lg:grid lg:gap-2"
          style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
        >
            {stages.map((stage, i) => {
              const selected = i === active;
              const done = i < active;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${uid}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group flex items-center gap-4 rounded-lg text-left lg:flex-col lg:items-center lg:gap-3 lg:text-center"
                >
                  <span
                    className={cn(
                      "relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium transition-all duration-300",
                      selected
                        ? "scale-110 border-accent bg-accent text-white shadow-[0_0_0_6px_rgb(21_94_239/0.18)]"
                        : done
                          ? dark
                            ? "border-accent/60 bg-night-2 text-accent-2"
                            : "border-accent/50 bg-white text-accent"
                          : dark
                            ? "border-white/15 bg-night-2 text-white/60 group-hover:border-white/40"
                            : "border-line-strong bg-white text-muted group-hover:border-ink/40",
                    )}
                  >
                    {stage.index}
                  </span>
                  <span className={cn("text-[0.95rem] font-medium leading-snug transition-colors lg:max-w-[9rem]", selected ? (dark ? "text-white" : "text-ink") : dark ? "text-white/60" : "text-muted")}>
                    {stage.label}
                  </span>
                </button>
              );
            })}
        </div>
      </div>
      <div className="mt-8">{panel}</div>
    </div>
  );
}
