import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Alternating editorial row used for methodology deep-dives on service pages. */
export function MethodRow({
  index,
  title,
  text,
  points,
  visual,
  flip = false,
  tone = "light",
}: {
  index: string;
  title: string;
  text: string;
  points: string[];
  visual: ReactNode;
  flip?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <article className={cn("grid gap-10 border-t py-14 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:items-center lg:gap-16", dark ? "border-white/10" : "border-line")}>
      <div data-reveal className={cn("min-w-0 lg:col-span-5", flip && "lg:order-2")}>
        <p className={cn("font-mono text-xs", dark ? "text-accent-2" : "text-accent")}>{index}</p>
        <h3 className={cn("mt-3 text-h3 font-semibold", dark ? "text-white" : "text-ink")}>{title}</h3>
        <p className={cn("mt-4 leading-relaxed", dark ? "text-muted-dark" : "text-muted")}>{text}</p>
        <ul className="mt-6 space-y-2">
          {points.map((p) => (
            <li key={p} className={cn("flex items-start gap-2.5 text-[0.95rem]", dark ? "text-white/80" : "text-ink-soft")}>
              <span aria-hidden="true" className={cn("mt-2.5 h-px w-3 shrink-0", dark ? "bg-accent-2" : "bg-accent")} />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div data-reveal style={{ ["--reveal-delay" as string]: "100ms" }} className={cn("min-w-0 lg:col-span-7", flip && "lg:order-1")}>
        {visual}
      </div>
    </article>
  );
}

/** Neutral frame for the small schematic visuals in method rows. */
export function VisualFrame({ children, className, dark = false, label }: { children: ReactNode; className?: string; dark?: boolean; label: string }) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-card)] border p-6 sm:p-8",
        dark ? "border-white/10 bg-night-2" : "border-line bg-white",
        className,
      )}
    >
      <figcaption className={cn("eyebrow mb-6", dark ? "text-muted-dark" : "text-muted")}>{label}</figcaption>
      {children}
    </figure>
  );
}
