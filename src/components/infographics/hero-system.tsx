import { Code2, FileText, LayoutTemplate, Route, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroNode {
  index: string;
  label: string;
  note: string;
  icon: LucideIcon;
  x: number;
  y: number;
}

const nodes: HeroNode[] = [
  { index: "01", label: "Business requirement", note: "goals · audience · scope", icon: FileText, x: 24, y: 9 },
  { index: "02", label: "Problem discovery", note: "questions before answers", icon: Search, x: 72, y: 22 },
  { index: "03", label: "Digital strategy", note: "sitemap · journeys", icon: Route, x: 28, y: 38 },
  { index: "04", label: "Interface design", note: "wireframe → UI → prototype", icon: LayoutTemplate, x: 72, y: 53 },
  { index: "05", label: "Web development", note: "components · CMS · forms", icon: Code2, x: 30, y: 68 },
];

const PATH =
  "M24 11.25 C 24 22, 72 14, 72 27.5 C 72 40, 28 34, 28 47.5 C 28 60, 72 52, 72 66.25 C 72 80, 30 72, 30 85 C 30 97, 62 92, 62 104";

/**
 * Hero infographic: how a business requirement becomes a live website.
 * Server-rendered; motion is CSS-only and stops under reduced motion.
 */
export function HeroSystem() {
  return (
    <figure aria-labelledby="hero-system-caption" className="relative">
      <figcaption id="hero-system-caption" className="sr-only">
        Diagram: a business requirement moves through problem discovery, digital strategy, interface design and web development to become a live digital experience.
      </figcaption>

      {/* Desktop composition: width is capped by viewport height so the hero fits one screen;
          mb-14 reserves room for the "live website" card, which hangs below the box. */}
      <div className="relative mx-auto mb-14 hidden aspect-[4/5] w-full max-w-[min(34rem,calc((100svh-13rem)*0.8))] lg:block" aria-hidden="true">
        <div className="dot-grid-dark absolute inset-0 rounded-3xl [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />
        <svg viewBox="0 0 100 125" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id="hero-path" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8aaeff" stopOpacity="0.2" />
              <stop offset="1" stopColor="#155eef" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d={PATH} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="6" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          <path d={PATH} fill="none" stroke="url(#hero-path)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d={PATH} fill="none" stroke="#a9bdff" strokeWidth="2" vectorEffect="non-scaling-stroke" className="flow-line" strokeLinecap="round" />
        </svg>

        {nodes.map((node, i) => {
          const Icon = node.icon;
          const right = node.x > 50;
          return (
            <div
              key={node.index}
              className={cn("absolute -translate-y-1/2", right ? "-translate-x-[85%]" : "-translate-x-[15%]")}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className="relative flex items-center gap-3 rounded-xl border border-white/12 bg-night-2/90 py-2.5 pr-4 pl-2.5 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur">
                <span className="relative flex size-9 items-center justify-center rounded-lg bg-accent/20 text-accent-2">
                  <span className="absolute inset-0 rounded-lg ring-1 ring-accent-2/50 animate-pulse-soft" style={{ animationDelay: `${i * 0.6}s` }} />
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="leading-tight">
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[0.62rem] text-accent-2">{node.index}</span>
                    <span className="text-[0.85rem] font-medium whitespace-nowrap text-white">{node.label}</span>
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.62rem] whitespace-nowrap text-muted-dark">{node.note}</span>
                </span>
              </div>
            </div>
          );
        })}

        {/* Annotations */}
        <span className="absolute top-[30%] left-[2%] font-mono text-[0.6rem] text-white/30">sitemap.fig</span>
        <span className="absolute top-[61%] left-[66%] font-mono text-[0.6rem] text-white/30">tokens.ts</span>

        {/* Live website */}
        <div className="absolute top-[78%] left-[34%] w-[60%] animate-float">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_30px_60px_-24px_rgb(0_0_0/0.85)]">
            <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2">
              <span className="size-1.5 rounded-full bg-line-strong" />
              <span className="size-1.5 rounded-full bg-line-strong" />
              <span className="size-1.5 rounded-full bg-line-strong" />
              <span className="ml-2 flex h-3.5 flex-1 items-center rounded-full bg-white px-2 font-mono text-[0.5rem] text-muted">yourbusiness.com</span>
              <span className="flex items-center gap-1 font-mono text-[0.5rem] font-medium text-success">
                <span className="size-1.5 rounded-full bg-success animate-pulse-soft" />
                LIVE
              </span>
            </div>
            <div className="space-y-2 p-3">
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-10 rounded-full bg-ink/80" />
                <span className="flex gap-1.5">
                  <span className="h-1 w-5 rounded-full bg-line-strong" />
                  <span className="h-1 w-5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-8 rounded-full bg-accent" />
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2 pt-1">
                <div className="col-span-3 space-y-1.5">
                  <span className="block h-2 w-full rounded-sm bg-ink" />
                  <span className="block h-2 w-4/5 rounded-sm bg-ink" />
                  <span className="block h-1 w-full rounded-sm bg-line-strong" />
                  <span className="block h-1 w-2/3 rounded-sm bg-line-strong" />
                  <span className="mt-1 block h-3 w-12 rounded-full bg-accent" />
                </div>
                <div className="col-span-2 rounded-md bg-gradient-to-br from-tint to-accent-2/40" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="h-6 rounded-sm border border-line bg-canvas" />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[0.65rem] tracking-wider text-accent-2">06 · LIVE DIGITAL EXPERIENCE</p>
        </div>
      </div>

      {/* Mobile / tablet composition */}
      <ol className="relative grid gap-3 sm:grid-cols-2 lg:hidden">
        {[...nodes, { index: "06", label: "Live digital experience", note: "launched · handed over", icon: LayoutTemplate, x: 0, y: 0 }].map((node, i) => {
          const Icon = node.icon;
          const last = i === nodes.length;
          return (
            <li
              key={node.index}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-3",
                last ? "border-accent/60 bg-accent/15 sm:col-span-2" : "border-white/10 bg-night-2/80",
              )}
            >
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", last ? "bg-accent text-white" : "bg-accent/20 text-accent-2")}>
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[0.65rem] text-accent-2">{node.index}</span>
                  <span className="text-sm font-medium text-white">{node.label}</span>
                </span>
                <span className="mt-0.5 block font-mono text-[0.65rem] text-muted-dark">{node.note}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
