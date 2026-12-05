import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

/** Hero for inner pages: editorial headline, intro and an optional visual. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  actions,
  visual,
  tone = "canvas",
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
  visual?: ReactNode;
  tone?: "canvas" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-24",
        dark ? "on-dark bg-night text-white" : "bg-canvas text-ink",
        className,
      )}
    >
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]", dark ? "grid-lines-dark" : "grid-lines")} />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} tone={dark ? "dark" : "light"} />
        <div className={cn("grid gap-12", visual && "lg:grid-cols-12 lg:items-center")}>
          <div className={cn(visual ? "lg:col-span-6" : "max-w-4xl")}>
            <p className={cn("eyebrow mb-6", dark ? "text-accent-2" : "text-accent")}>{eyebrow}</p>
            <h1 className="text-h1 font-semibold">{title}</h1>
            {intro && <div className={cn("mt-6 max-w-2xl text-lead", dark ? "text-muted-dark" : "text-muted")}>{intro}</div>}
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {visual && <div className="lg:col-span-6">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
