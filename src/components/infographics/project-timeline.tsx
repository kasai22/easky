import { cn } from "@/lib/utils";
import type { ProcessStage } from "@/types/content";

/**
 * Six-stage delivery timeline. Horizontal on desktop, vertical connected
 * timeline on smaller screens. Server-rendered; reveal is CSS-only.
 */
export function ProjectTimeline({ stages, tone = "dark" }: { stages: ProcessStage[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-0 lg:grid-cols-6 lg:gap-4">
      <span aria-hidden="true" className={cn("absolute top-0 bottom-0 left-[1.15rem] w-px lg:top-[1.15rem] lg:right-[8%] lg:bottom-auto lg:left-[8%] lg:h-px lg:w-auto", dark ? "bg-white/15" : "bg-line-strong")} />
      {stages.map((stage, i) => (
        <li key={stage.id} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }} className="relative grid grid-cols-[2.3rem_1fr] gap-4 pb-10 last:pb-0 lg:block lg:pb-0">
          <span
            className={cn(
              "relative z-10 flex size-[2.3rem] items-center justify-center rounded-full border font-mono text-xs font-medium",
              i === stages.length - 1 ? "border-accent bg-accent text-white" : dark ? "border-accent-2/40 bg-night text-accent-2" : "border-accent/40 bg-white text-accent",
            )}
          >
            {stage.index}
          </span>
          <div className="lg:mt-6">
            <h3 className={cn("text-lg font-semibold", dark ? "text-white" : "text-ink")}>{stage.name}</h3>
            <p className={cn("mt-2 text-[0.94rem] leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{stage.summary}</p>
            <div className={cn("mt-4 rounded-lg border p-3", dark ? "border-white/10 bg-white/[0.03]" : "border-line bg-white")}>
              <p className={cn("eyebrow mb-1.5 text-[0.62rem]", dark ? "text-accent-2" : "text-accent")}>You provide</p>
              <p className={cn("text-sm leading-snug", dark ? "text-white/80" : "text-ink-soft")}>{stage.client[0]}</p>
            </div>
            <p className={cn("mt-3 font-mono text-[0.68rem] uppercase tracking-wider", dark ? "text-white/45" : "text-muted")}>✓ {stage.milestone}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
