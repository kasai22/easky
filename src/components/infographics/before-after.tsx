import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Side-by-side on desktop, stacked on mobile. Icons are paired with text. */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  tone = "light",
}: {
  before: string[];
  after: string[];
  beforeLabel?: string;
  afterLabel?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="relative grid gap-4 md:grid-cols-2 md:gap-0">
      <div className={cn("rounded-[var(--radius-card)] border p-6 sm:p-8 md:rounded-r-none md:border-r-0", dark ? "border-white/10 bg-white/[0.02]" : "border-line bg-canvas")}>
        <p className={cn("eyebrow mb-5", dark ? "text-muted-dark" : "text-muted")}>{beforeLabel}</p>
        <ul className="space-y-3.5">
          {before.map((item) => (
            <li key={item} className={cn("flex items-start gap-3", dark ? "text-white/60" : "text-muted")}>
              <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full", dark ? "bg-white/10" : "bg-line")}>
                <X aria-hidden="true" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn("relative rounded-[var(--radius-card)] border p-6 sm:p-8 md:rounded-l-none", dark ? "border-accent/50 bg-accent/10" : "border-accent/30 bg-white shadow-[0_24px_60px_-36px_rgb(21_94_239/0.5)]")}>
        <span aria-hidden="true" className="absolute top-1/2 -left-4 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-accent font-mono text-xs text-white md:flex">
          →
        </span>
        <p className={cn("eyebrow mb-5", dark ? "text-accent-2" : "text-accent")}>{afterLabel}</p>
        <ul className="space-y-3.5">
          {after.map((item) => (
            <li key={item} className={cn("flex items-start gap-3", dark ? "text-white" : "text-ink")}>
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Check aria-hidden="true" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
