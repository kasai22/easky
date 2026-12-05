import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Tone = "canvas" | "white" | "dark" | "tint";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas text-ink",
  white: "bg-white text-ink",
  dark: "on-dark bg-night text-white",
  tint: "bg-tint/60 text-ink",
};

export function Section({
  id,
  tone = "canvas",
  className,
  containerClassName,
  children,
  bleed = false,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  /** Skip the inner container for full-bleed layouts. */
  bleed?: boolean;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 sm:py-24 lg:py-32", tones[tone], className)}>
      {bleed ? children : <div className={cn("container-x", containerClassName)}>{children}</div>}
    </section>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  id,
  tone = "light",
  align = "left",
  className,
  as: Heading = "h2",
  aside,
}: {
  index?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "split" | "center";
  className?: string;
  as?: "h1" | "h2";
  aside?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal
      className={cn(
        "mb-12 lg:mb-16",
        align === "split" && "grid gap-6 lg:grid-cols-12 lg:items-end",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-7")}>
        <p className={cn("eyebrow mb-5 flex items-center gap-3", align === "center" && "justify-center", dark ? "text-accent-2" : "text-accent")}>
          {index && <span className={cn("rounded-sm px-1.5 py-0.5", dark ? "bg-white/10 text-white" : "bg-ink text-white")}>{index}</span>}
          <span>{eyebrow}</span>
        </p>
        <Heading id={id} className={cn("text-h2 font-semibold", dark ? "text-white" : "text-ink")}>
          {title}
        </Heading>
        {intro && align !== "split" && <div className={cn("mt-6 max-w-2xl text-lead", align === "center" && "mx-auto", dark ? "text-muted-dark" : "text-muted")}>{intro}</div>}
      </div>
      {align === "split" && (
        <div className="lg:col-span-5 lg:pb-1">
          {intro && <div className={cn("text-lead", dark ? "text-muted-dark" : "text-muted")}>{intro}</div>}
          {aside}
        </div>
      )}
    </div>
  );
}
