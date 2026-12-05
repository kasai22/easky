"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface Region {
  id: string;
  label: string;
  question: string;
  purpose: string;
  includes: string[];
}

const regions: Region[] = [
  {
    id: "header",
    label: "Header",
    question: "Whose website is this?",
    purpose: "Establishes identity in the first second: logo, and a persistent way back home. It stays consistent on every page so visitors always know where they are.",
    includes: ["Logo / wordmark", "Persistent primary action", "Sticky behaviour on scroll"],
  },
  {
    id: "navigation",
    label: "Navigation",
    question: "Where can I go from here?",
    purpose: "A short, descriptive menu built from the sitemap. Labels describe destinations, not abstractions, and the same structure works with a mouse, keyboard and touch.",
    includes: ["5–6 top-level items", "Descriptive labels", "Accessible mobile menu"],
  },
  {
    id: "hero",
    label: "Hero",
    question: "What do you do, and for whom?",
    purpose: "Answers the visitor's first question in one headline and one sentence, then offers one primary and one secondary action.",
    includes: ["Specific headline", "Supporting sentence", "Primary + secondary CTA"],
  },
  {
    id: "value",
    label: "Value proposition",
    question: "Why should I care?",
    purpose: "Explains the outcome the visitor gets and what makes the business different, in plain language rather than slogans.",
    includes: ["Outcome-led points", "Differentiators", "Short supporting evidence"],
  },
  {
    id: "services",
    label: "Services",
    question: "Can you solve my problem?",
    purpose: "Presents what is offered as clear, comparable options, each linking to a detail page where the visitor can self-qualify.",
    includes: ["Service summaries", "Links to detail pages", "Who each service suits"],
  },
  {
    id: "proof",
    label: "Social proof",
    question: "Have you done this before?",
    purpose: "Builds trust with genuine evidence — case studies, live work, approved testimonials. Nothing invented, and attribution always clear.",
    includes: ["Selected work", "Approved testimonials only", "Credentials"],
  },
  {
    id: "conversion",
    label: "Conversion section",
    question: "How do I start?",
    purpose: "A focused call to action that tells visitors what happens next and keeps the effort required low.",
    includes: ["Clear CTA", "What happens next", "Alternative contact route"],
  },
  {
    id: "footer",
    label: "Footer",
    question: "Where do I find everything else?",
    purpose: "A dependable index of the site, contact details and legal pages for visitors who scroll to the end.",
    includes: ["Sitemap links", "Contact details", "Privacy & legal"],
  },
];

export function WebsiteAnatomy() {
  const [active, setActive] = useState(2);
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const current = regions[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = regions.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      refs.current[regions[next].id]?.focus();
    }
  };

  const regionButton = (id: string, className: string, children: ReactNode) => {
    const index = regions.findIndex((r) => r.id === id);
    const selected = index === active;
    return (
      <button
        ref={(el) => {
          refs.current[id] = el;
        }}
        id={`${uid}-tab-${id}`}
        role="tab"
        type="button"
        aria-selected={selected}
        aria-controls={`${uid}-panel`}
        tabIndex={selected ? 0 : -1}
        onClick={() => setActive(index)}
        onKeyDown={(e) => onKeyDown(e, index)}
        className={cn(
          "group relative w-full rounded-md border border-dashed text-left transition-all duration-300",
          selected ? "border-accent bg-accent/10 ring-2 ring-accent/30" : "border-line-strong bg-white hover:border-accent/50 hover:bg-tint/40",
          className,
        )}
      >
        <span
          className={cn(
            "absolute -top-2.5 left-2 rounded-sm px-1.5 font-mono text-[0.6rem] uppercase tracking-wider transition-colors",
            selected ? "bg-accent text-white" : "bg-canvas text-muted group-hover:text-accent",
          )}
        >
          {String(index + 1).padStart(2, "0")} {regions[index].label}
        </span>
        {children}
      </button>
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-canvas shadow-[0_30px_60px_-40px_rgb(7_26_51/0.4)]">
          <div className="flex items-center gap-1.5 border-b border-line bg-white px-4 py-2.5">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="ml-3 h-4 flex-1 rounded-full bg-canvas" />
          </div>
          <div role="tablist" aria-label="Website anatomy" aria-orientation="vertical" className="grid grid-cols-6 gap-x-3 gap-y-5 p-4 pt-6 sm:p-6 sm:pt-7">
            {regionButton(
              "header",
              "col-span-2 flex h-12 items-center px-3",
              <span aria-hidden="true" className="flex items-center gap-2">
                <span className="size-4 rounded bg-ink" />
                <span className="h-2 w-12 rounded-full bg-ink/70" />
              </span>,
            )}
            {regionButton(
              "navigation",
              "col-span-4 flex h-12 items-center justify-end gap-2 px-3",
              <span aria-hidden="true" className="flex items-center gap-2">
                <span className="hidden h-1.5 w-8 rounded-full bg-line-strong sm:block" />
                <span className="h-1.5 w-8 rounded-full bg-line-strong" />
                <span className="h-1.5 w-8 rounded-full bg-line-strong" />
                <span className="h-4 w-12 rounded-full bg-accent/70" />
              </span>,
            )}
            {regionButton(
              "hero",
              "col-span-6 grid h-32 grid-cols-5 items-center gap-3 px-4 sm:h-36",
              <span aria-hidden="true" className="contents">
                <span className="col-span-3 space-y-2">
                  <span className="block h-3 w-full rounded-sm bg-ink/80" />
                  <span className="block h-3 w-3/4 rounded-sm bg-ink/80" />
                  <span className="block h-1.5 w-5/6 rounded-full bg-line-strong" />
                  <span className="flex gap-2 pt-1">
                    <span className="h-4 w-14 rounded-full bg-accent/70" />
                    <span className="h-4 w-12 rounded-full border border-line-strong" />
                  </span>
                </span>
                <span className="col-span-2 h-20 rounded-md bg-gradient-to-br from-tint to-accent-2/40" />
              </span>,
            )}
            {regionButton(
              "value",
              "col-span-6 grid h-16 grid-cols-3 items-center gap-3 px-4",
              <span aria-hidden="true" className="contents">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="space-y-1.5">
                    <span className="block h-1.5 w-2/3 rounded-full bg-ink/60" />
                    <span className="block h-1 w-full rounded-full bg-line-strong" />
                  </span>
                ))}
              </span>,
            )}
            {regionButton(
              "services",
              "col-span-6 grid h-24 grid-cols-2 items-stretch gap-3 p-3 sm:col-span-4",
              <span aria-hidden="true" className="contents">
                {[0, 1].map((k) => (
                  <span key={k} className="rounded-sm border border-line bg-canvas p-2">
                    <span className="block h-1.5 w-1/2 rounded-full bg-ink/60" />
                    <span className="mt-2 block h-1 w-full rounded-full bg-line-strong" />
                    <span className="mt-1 block h-1 w-4/5 rounded-full bg-line-strong" />
                  </span>
                ))}
              </span>,
            )}
            {regionButton(
              "proof",
              "col-span-6 flex h-24 flex-col justify-center gap-2 px-3 sm:col-span-2",
              <span aria-hidden="true" className="space-y-2">
                <span className="block h-8 rounded-sm bg-tint" />
                <span className="block h-1 w-full rounded-full bg-line-strong" />
              </span>,
            )}
            {regionButton(
              "conversion",
              "col-span-6 flex h-20 items-center justify-between gap-4 bg-night/[0.04] px-4",
              <span aria-hidden="true" className="flex w-full items-center justify-between gap-4">
                <span className="space-y-1.5">
                  <span className="block h-2.5 w-36 rounded-sm bg-ink/80" />
                  <span className="block h-1.5 w-24 rounded-full bg-line-strong" />
                </span>
                <span className="h-6 w-20 rounded-full bg-accent/80" />
              </span>,
            )}
            {regionButton(
              "footer",
              "col-span-6 grid h-14 grid-cols-4 items-center gap-3 px-4",
              <span aria-hidden="true" className="contents">
                {[0, 1, 2, 3].map((k) => (
                  <span key={k} className="space-y-1">
                    <span className="block h-1 w-2/3 rounded-full bg-ink/40" />
                    <span className="block h-1 w-1/2 rounded-full bg-line-strong" />
                  </span>
                ))}
              </span>,
            )}
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">Select any region of the page to see what it is for. Use the arrow keys to move between regions.</p>
      </div>

      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${current.id}`} tabIndex={0} className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs text-accent">
                {String(active + 1).padStart(2, "0")} / {String(regions.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-h3 font-semibold text-ink">{current.label}</h3>
              <p className="mt-4 rounded-lg bg-tint px-4 py-3 text-accent-deep">
                <span className="eyebrow mr-2 text-[0.62rem]">Visitor asks</span>“{current.question}”
              </p>
              <p className="mt-5 leading-relaxed text-muted">{current.purpose}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                {current.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <span aria-hidden="true" className="h-px w-4 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
