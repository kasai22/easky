import { cn } from "@/lib/utils";
import type { ProjectFlowStep } from "@/types/project";

/** Stepped workflow / lifecycle diagram for case studies. */
export function ProjectWorkflow({ title, steps }: { title: string; steps: ProjectFlowStep[] }) {
  return (
    <figure aria-label={title} className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <figcaption className="eyebrow relative mb-8 text-muted">{title}</figcaption>
      <ol className="relative grid gap-6 md:gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${steps.length > 4 ? 9 : 11}rem), 1fr))` }}>
          {steps.map((step, i) => (
            <li key={step.label} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="relative">
              <div className="flex items-center gap-2">
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[0.7rem]", i === steps.length - 1 ? "bg-accent text-white" : "bg-tint text-accent-deep")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < steps.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-accent/50 to-line" />}
              </div>
              <p className="mt-3 font-semibold text-ink">{step.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
            </li>
          ))}
      </ol>
    </figure>
  );
}
