import { ArrowRight, Check, FileText, Globe, Lightbulb, MessageCircle, Monitor, Search, Smartphone, Tablet, X, Code2, PenTool, Rocket, Sheet, Share2, MapPin, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProblemVisual } from "@/types/content";

/**
 * Small, data-free illustrations for each business problem.
 * Every visual carries text labels so meaning never relies on shape alone.
 */
export function BusinessProblemVisual({ visual, title }: { visual: ProblemVisual; title: string }) {
  const content: Record<ProblemVisual, ReactNode> = {
    "before-after": <BeforeAfterSites />,
    journey: <FrictionJourney />,
    visibility: <VisibilityChain />,
    consolidate: <ConsolidateSources />,
    performance: <PerformanceSchematic />,
    "idea-to-production": <IdeaToProduction />,
  };
  return (
    <figure className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-5 sm:p-7">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="relative">{content[visual]}</div>
      <figcaption className="sr-only">Illustration: {title}</figcaption>
    </figure>
  );
}

function Label({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "accent" | "danger" | "success" }) {
  return (
    <span
      className={cn(
        "font-mono text-[0.65rem] uppercase tracking-[0.12em]",
        tone === "muted" && "text-muted",
        tone === "accent" && "text-accent",
        tone === "danger" && "text-danger",
        tone === "success" && "text-success",
      )}
    >
      {children}
    </span>
  );
}

function MiniBrowser({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-line bg-white shadow-sm", className)}>
      <div className="flex gap-1 border-b border-line bg-canvas px-2 py-1.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
      </div>
      <div className="p-2.5">{children}</div>
    </div>
  );
}

function BeforeAfterSites() {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
      <div>
        <Label tone="danger">Before</Label>
        <MiniBrowser className="mt-2 grayscale">
          <div className="space-y-1.5">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5, 6].map((k) => (
                <span key={k} className="h-1 flex-1 rounded-full bg-line-strong" />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-1">
              <span className="col-span-2 h-8 rounded-sm bg-line" />
              <span className="h-12 rounded-sm bg-line-strong" />
              <span className="h-5 rounded-sm bg-line-strong" />
              <span className="col-span-2 h-3 rounded-sm bg-line" />
            </div>
            <span className="block h-1 w-full rounded-full bg-line" />
            <span className="block h-1 w-3/4 rounded-full bg-line" />
            <span className="block h-1 w-5/6 rounded-full bg-line" />
          </div>
        </MiniBrowser>
        <ul className="mt-3 space-y-1 text-xs text-muted">
          <li>Crowded navigation</li>
          <li>No clear next step</li>
          <li>Breaks on mobile</li>
        </ul>
      </div>
      <ArrowRight aria-hidden="true" className="size-5 text-accent" />
      <div>
        <Label tone="success">After</Label>
        <MiniBrowser className="mt-2 ring-2 ring-accent/20">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-6 rounded-full bg-ink" />
              <span className="h-2.5 w-7 rounded-full bg-accent" />
            </div>
            <span className="block h-2 w-5/6 rounded-sm bg-ink" />
            <span className="block h-2 w-3/5 rounded-sm bg-ink" />
            <span className="block h-3 w-10 rounded-full bg-accent" />
            <div className="grid grid-cols-3 gap-1 pt-1">
              {[1, 2, 3].map((k) => (
                <span key={k} className="h-5 rounded-sm bg-tint" />
              ))}
            </div>
          </div>
        </MiniBrowser>
        <ul className="mt-3 space-y-1 text-xs text-ink-soft">
          <li>Clear hierarchy</li>
          <li>One primary action</li>
          <li>Responsive layout</li>
        </ul>
      </div>
    </div>
  );
}

const journeySteps = ["Land", "Understand", "Compare", "Trust", "Enquire"];

function FrictionJourney() {
  return (
    <div className="space-y-6">
      <div>
        <Label tone="danger">Current journey · friction points</Label>
        <ol className="mt-3 flex items-center">
          {journeySteps.map((step, i) => {
            const friction = i === 1 || i === 3;
            return (
              <li key={step} className="flex flex-1 items-center last:flex-none">
                <span className="flex flex-col items-center gap-1.5">
                  <span className={cn("flex size-8 items-center justify-center rounded-full border text-xs", friction ? "border-danger/40 bg-danger/10 text-danger" : "border-line-strong bg-white text-muted")}>
                    {friction ? <X aria-hidden="true" className="size-3.5" /> : i + 1}
                  </span>
                  <span className="text-[0.65rem] text-muted">{step}</span>
                </span>
                {i < journeySteps.length - 1 && <span className="mx-1 mb-5 h-px flex-1 border-t border-dashed border-line-strong" />}
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-xs text-danger">Exits at “Understand” and “Trust”</p>
      </div>
      <div>
        <Label tone="success">Redesigned journey</Label>
        <ol className="mt-3 flex items-center">
          {journeySteps.map((step, i) => (
            <li key={step} className="flex flex-1 items-center last:flex-none">
              <span className="flex flex-col items-center gap-1.5">
                <span className={cn("flex size-8 items-center justify-center rounded-full text-xs", i === journeySteps.length - 1 ? "bg-accent text-white" : "bg-tint text-accent-deep")}>
                  {i === journeySteps.length - 1 ? <Check aria-hidden="true" className="size-3.5" /> : i + 1}
                </span>
                <span className="text-[0.65rem] text-ink-soft">{step}</span>
              </span>
              {i < journeySteps.length - 1 && <span className="mx-1 mb-5 h-0.5 flex-1 bg-accent/60" />}
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-ink-soft">Clear navigation and content order carry visitors to an enquiry.</p>
      </div>
    </div>
  );
}

function VisibilityChain() {
  const chain = [
    { icon: MapPin, label: "Your business", sub: "services · credibility" },
    { icon: Globe, label: "Structured website", sub: "semantic pages · metadata" },
    { icon: Search, label: "Search discovery", sub: "indexable, descriptive" },
    { icon: Mail, label: "Enquiry", sub: "clear contact route" },
  ];
  return (
    <div>
      <ol className="grid gap-3 sm:grid-cols-4">
        {chain.map((c, i) => {
          const Icon = c.icon;
          return (
            <li key={c.label} className="relative flex items-center gap-3 sm:flex-col sm:items-start">
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", i === 1 ? "bg-accent text-white" : "bg-tint text-accent-deep")}>
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">{c.label}</span>
                <span className="block font-mono text-[0.62rem] text-muted">{c.sub}</span>
              </span>
              {i < chain.length - 1 && <ArrowRight aria-hidden="true" className="absolute top-3 -right-2.5 hidden size-4 text-accent/60 sm:block" />}
            </li>
          );
        })}
      </ol>
      <div className="mt-6 grid grid-cols-3 gap-2 rounded-lg border border-dashed border-line-strong p-3 font-mono text-[0.62rem] text-muted">
        <span>&lt;title&gt;</span>
        <span>&lt;h1&gt; · &lt;h2&gt;</span>
        <span>sitemap.xml</span>
        <span>meta description</span>
        <span>alt text</span>
        <span>schema.org</span>
      </div>
      <p className="mt-3 text-xs text-muted">Foundations for discovery — not a ranking guarantee.</p>
    </div>
  );
}

function ConsolidateSources() {
  const sources = [
    { icon: Share2, label: "Social profiles" },
    { icon: FileText, label: "PDF brochure" },
    { icon: MessageCircle, label: "Chat threads" },
    { icon: MapPin, label: "Directory listing" },
    { icon: Sheet, label: "Spreadsheets" },
  ];
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1.1fr]">
      <ul className="space-y-2">
        {sources.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.label} className="flex items-center gap-2.5 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-muted" style={{ marginLeft: `${(i % 2) * 10}px` }}>
              <Icon aria-hidden="true" className="size-3.5" />
              {s.label}
            </li>
          );
        })}
      </ul>
      <svg aria-hidden="true" viewBox="0 0 40 120" className="mx-auto hidden h-40 w-10 sm:block">
        {[12, 36, 60, 84, 108].map((y) => (
          <path key={y} d={`M0 ${y} C 22 ${y}, 18 60, 40 60`} fill="none" className="flow-line stroke-accent/50" strokeWidth="1.2" />
        ))}
      </svg>
      <MiniBrowser className="ring-2 ring-accent/20">
        <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-widest text-accent">One source of truth</p>
        <ul className="space-y-1.5 text-xs text-ink-soft">
          {["Services", "Products", "About & credentials", "Contact & location", "FAQs"].map((x) => (
            <li key={x} className="flex items-center gap-1.5">
              <Check aria-hidden="true" className="size-3 text-accent" />
              {x}
            </li>
          ))}
        </ul>
      </MiniBrowser>
    </div>
  );
}

function PerformanceSchematic() {
  const checks = ["Images sized and compressed per device", "Fonts loaded without layout shift", "Only essential JavaScript shipped", "Layouts adapt, not just shrink"];
  return (
    <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-end">
      <div className="flex items-end gap-3" aria-hidden="true">
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex h-24 w-14 flex-col gap-1 rounded-md border-2 border-ink/80 p-1">
            <span className="h-1 w-6 rounded-full bg-ink" />
            <span className="h-3 rounded-sm bg-accent/80" />
            <span className="h-6 rounded-sm bg-tint" />
            <span className="h-2 rounded-sm bg-tint" />
          </div>
          <Smartphone className="size-3.5 text-muted" />
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="grid h-28 w-20 grid-cols-2 gap-1 rounded-md border-2 border-ink/80 p-1">
            <span className="col-span-2 h-3 rounded-sm bg-accent/80" />
            <span className="h-8 rounded-sm bg-tint" />
            <span className="h-8 rounded-sm bg-tint" />
            <span className="col-span-2 h-3 rounded-sm bg-tint" />
          </div>
          <Tablet className="size-3.5 text-muted" />
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="grid h-24 w-32 grid-cols-3 gap-1 rounded-md border-2 border-ink/80 p-1">
            <span className="col-span-2 h-8 rounded-sm bg-accent/80" />
            <span className="h-8 rounded-sm bg-tint" />
            <span className="h-6 rounded-sm bg-tint" />
            <span className="h-6 rounded-sm bg-tint" />
            <span className="h-6 rounded-sm bg-tint" />
          </div>
          <Monitor className="size-3.5 text-muted" />
        </div>
      </div>
      <ul className="space-y-2">
        {checks.map((c) => (
          <li key={c} className="flex items-start gap-2 text-sm text-ink-soft">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
              <Check aria-hidden="true" className="size-3" />
            </span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function IdeaToProduction() {
  const steps = [
    { icon: Lightbulb, label: "Idea", sub: "what it should do" },
    { icon: FileText, label: "Brief", sub: "scope agreed" },
    { icon: PenTool, label: "Design", sub: "prototype approved" },
    { icon: Code2, label: "Build", sub: "staging review" },
    { icon: Rocket, label: "Launch", sub: "live + handover" },
  ];
  return (
    <div>
      <ol className="relative grid grid-cols-5 gap-2">
        <span aria-hidden="true" className="absolute top-5 right-[10%] left-[10%] h-px bg-gradient-to-r from-accent-2 to-accent" />
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.label} className="relative flex flex-col items-center text-center">
              <span className={cn("relative flex size-10 items-center justify-center rounded-full border-2 bg-white", i === steps.length - 1 ? "border-accent bg-accent text-white" : "border-accent/40 text-accent")}>
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span className="mt-2 text-xs font-medium text-ink sm:text-sm">{s.label}</span>
              <span className="hidden font-mono text-[0.6rem] text-muted sm:block">{s.sub}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 flex items-center gap-3 rounded-lg bg-tint px-4 py-3 text-sm text-accent-deep">
        <span className="font-mono text-[0.65rem] uppercase tracking-widest">One lead</span>
        <span className="h-px flex-1 bg-accent/30" />
        <span>from first conversation to launch</span>
      </div>
    </div>
  );
}
