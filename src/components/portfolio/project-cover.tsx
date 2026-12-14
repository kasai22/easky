import Image from "next/image";
import type { ReactNode } from "react";
import { cn, hostname } from "@/lib/utils";
import type { CoverLayout, Project } from "@/types/project";

/**
 * Project cover. Uses the first approved screenshot when one exists;
 * otherwise renders a schematic reconstruction of the page structure,
 * clearly labelled so it is never mistaken for a real screenshot (PRD §6.6).
 */
export function ProjectCover({ project, className, priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { project: Project; className?: string; priority?: boolean; sizes?: string }) {
  const shot = project.screenshots[0];
  const address = project.liveUrl ? hostname(project.liveUrl) : `${project.slug} · case study`;
  const darkUi = project.cover.layout === "dashboard" || project.cover.layout === "ai-chat";

  return (
    <div className={cn("relative overflow-hidden rounded-[var(--radius-frame)] border border-line bg-white shadow-[0_24px_50px_-30px_rgb(7_26_51/0.45)]", className)}>
      <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="ml-2 flex h-4 min-w-0 flex-1 items-center truncate rounded-full bg-white px-2.5 font-mono text-[0.58rem] text-muted">{address}</span>
      </div>
      {shot ? (
        <div className="relative aspect-[16/10]">
          <Image src={shot.src} alt={shot.alt} fill sizes={sizes} preload={priority} className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className={cn("relative aspect-[16/10] overflow-hidden transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]", darkUi ? "bg-night" : "bg-white")} aria-hidden="true">
          <Schematic layout={project.cover.layout} headline={project.cover.headline} nav={project.cover.nav} title={project.title} />
          <span className={cn("absolute right-2.5 bottom-2.5 rounded-sm px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-wider", darkUi ? "bg-white/10 text-white/60" : "bg-canvas text-muted")}>
            Schematic · not a screenshot
          </span>
        </div>
      )}
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-line-strong", className)} />;
}

function Schematic({ layout, headline, nav, title }: { layout: CoverLayout; headline: string; nav: string[]; title: string }) {
  if (layout === "dashboard") return <DashboardSchematic nav={nav} title={title} />;
  if (layout === "ai-chat") return <ChatSchematic title={title} />;

  const bodies: Record<Exclude<CoverLayout, "dashboard" | "ai-chat">, ReactNode> = {
    advisory: (
      <div className="grid grid-cols-3 gap-2">
        {["01", "02", "03"].map((n) => (
          <div key={n} className="rounded-sm border border-line p-1.5">
            <span className="font-mono text-[0.45rem] text-accent">{n}</span>
            <Bar className="mt-1 w-4/5 bg-ink/50" />
            <Bar className="mt-1 h-1 w-full" />
          </div>
        ))}
      </div>
    ),
    commerce: (
      <div className="grid grid-cols-4 gap-1.5">
        <div className="col-span-2 row-span-2 flex flex-col justify-between rounded-sm border border-dashed border-accent/50 bg-tint/50 p-1.5">
          <span className="font-mono text-[0.42rem] text-accent">UPLOAD · STL · STEP</span>
          <span className="h-2.5 w-10 rounded-full bg-accent" />
        </div>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="aspect-square rounded-sm bg-canvas">
            <span className="m-auto mt-2 block size-3 rotate-45 rounded-[2px] bg-accent-2/60" />
          </div>
        ))}
      </div>
    ),
    marketplace: (
      <div className="space-y-1.5">
        <div className="flex h-4 items-center rounded-full border border-line px-2">
          <Bar className="h-1 w-16" />
        </div>
        <div className="flex gap-1">
          {["Books", "Cycles", "Hostel", "Tickets"].map((c) => (
            <span key={c} className="rounded-full bg-tint px-1.5 font-mono text-[0.42rem] text-accent-deep">
              {c}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="rounded-sm border border-line p-1">
              <span className="block h-5 rounded-[2px] bg-canvas" />
              <Bar className="mt-1 h-1 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    ),
    logistics: (
      <svg viewBox="0 0 200 50" className="h-14 w-full">
        <path d="M10 40 C 50 5, 90 45, 130 15 S 180 20, 192 8" fill="none" stroke="#155eef" strokeWidth="1.5" strokeDasharray="3 3" />
        {[
          [10, 40],
          [70, 26],
          [130, 15],
          [192, 8],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill="white" stroke="#155eef" strokeWidth="1.5" />
        ))}
      </svg>
    ),
    portal: (
      <div className="space-y-2">
        <div className="grid grid-cols-5 gap-1">
          {nav.map((n) => (
            <span key={n} className="rounded-sm bg-tint py-1 text-center font-mono text-[0.42rem] text-accent-deep">
              {n}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1">
          {["Submitted", "Review", "Shortlist", "Decision"].map((s, i) => (
            <span key={s} className="flex flex-1 items-center gap-1">
              <span className={cn("size-2 shrink-0 rounded-full", i < 2 ? "bg-accent" : "bg-line-strong")} />
              <span className="font-mono text-[0.4rem] text-muted">{s}</span>
            </span>
          ))}
        </div>
      </div>
    ),
    portfolio: (
      <div className="grid grid-cols-3 gap-1.5">
        <div className="col-span-2 h-10 rounded-sm bg-night" />
        <div className="h-10 rounded-sm bg-tint" />
        <span className="font-mono text-[0.42rem] text-accent">FIG. 01</span>
        <span className="font-mono text-[0.42rem] text-accent">FIG. 02</span>
        <span className="font-mono text-[0.42rem] text-accent">FIG. 03</span>
      </div>
    ),
    talent: (
      <div className="grid grid-cols-3 gap-1.5">
        {["Learn", "Build", "Hire"].map((c) => (
          <div key={c} className="rounded-sm border border-line p-1.5">
            <span className="text-[0.5rem] font-semibold text-ink">{c}</span>
            <Bar className="mt-1 h-1" />
          </div>
        ))}
      </div>
    ),
  };

  return (
    <div className="flex h-full flex-col p-[5%]">
      <div className="flex items-center justify-between">
        <span className="text-[0.62rem] font-semibold tracking-tight text-ink">{title}</span>
        <span className="flex items-center gap-2">
          {nav.slice(0, 4).map((n) => (
            <span key={n} className="hidden font-mono text-[0.45rem] text-muted sm:inline">
              {n}
            </span>
          ))}
          <span className="h-3 w-8 rounded-full bg-accent" />
        </span>
      </div>
      <div className="mt-[6%] max-w-[78%]">
        <p className="text-[clamp(0.8rem,2.2vw,1.35rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-ink">{headline}</p>
        <Bar className="mt-2 w-3/5" />
        <Bar className="mt-1 w-2/5" />
      </div>
      <div className="mt-auto">{bodies[layout]}</div>
    </div>
  );
}

function DashboardSchematic({ nav, title }: { nav: string[]; title: string }) {
  return (
    <div className="grid h-full grid-cols-[22%_1fr]">
      <div className="space-y-2 border-r border-white/10 p-[8%]">
        <span className="block text-[0.55rem] font-semibold text-white">{title}</span>
        {nav.map((n, i) => (
          <span key={n} className={cn("block rounded-sm px-1 py-0.5 font-mono text-[0.45rem]", i === 1 ? "bg-accent/30 text-white" : "text-white/40")}>
            {n}
          </span>
        ))}
      </div>
      <div className="space-y-2 p-[4%]">
        <div className="grid grid-cols-4 gap-1.5">
          {["Moving", "Halted", "Stopped", "Inactive"].map((s, i) => (
            <div key={s} className="rounded-sm border border-white/10 bg-white/5 p-1.5">
              <span className={cn("block size-1.5 rounded-full", ["bg-emerald-400", "bg-amber-400", "bg-red-400", "bg-slate-400"][i])} />
              <span className="mt-1 block font-mono text-[0.42rem] text-white/60">{s}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="col-span-2 h-16 rounded-sm border border-white/10 bg-white/5 p-1">
            <svg viewBox="0 0 100 40" className="size-full" preserveAspectRatio="none">
              <path d="M0 30 C 20 10, 35 35, 55 18 S 85 22, 100 6" fill="none" stroke="#8aaeff" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="space-y-1 rounded-sm border border-white/10 bg-white/5 p-1.5">
            {["Created", "Dispatched", "Ongoing", "Completed"].map((s) => (
              <span key={s} className="block font-mono text-[0.4rem] text-white/50">
                ▸ {s}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-sm border border-white/10">
          <div className="grid grid-cols-[1.2fr_1fr_1fr_0.8fr] gap-2 border-b border-white/10 bg-white/5 px-2 py-1 font-mono text-[0.4rem] uppercase text-white/45">
            <span>Trip</span>
            <span>Vehicle</span>
            <span>Route</span>
            <span>Status</span>
          </div>
          {["bg-emerald-400", "bg-amber-400", "bg-emerald-400", "bg-slate-400", "bg-emerald-400", "bg-red-400"].map((dot, i) => (
            <div key={i} className="grid grid-cols-[1.2fr_1fr_1fr_0.8fr] items-center gap-2 border-b border-white/5 px-2 py-[0.35rem] last:border-b-0">
              <span className="h-1 w-3/4 rounded-full bg-white/25" />
              <span className="h-1 w-2/3 rounded-full bg-white/15" />
              <span className="h-1 w-4/5 rounded-full bg-white/15" />
              <span className={cn("size-1.5 rounded-full", dot)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatSchematic({ title }: { title: string }) {
  return (
    <div className="flex h-full flex-col gap-2 p-[5%]">
      <span className="text-[0.6rem] font-semibold text-white">{title}</span>
      <span className="max-w-[60%] self-end rounded-lg rounded-br-sm bg-accent px-2 py-1 text-[0.5rem] text-white">A saree for an evening wedding, in deep green?</span>
      <div className="max-w-[78%] rounded-lg rounded-bl-sm border border-white/10 bg-white/5 p-2">
        <span className="block text-[0.5rem] text-white/80">Here are three matches, ranked:</span>
        <div className="mt-1.5 space-y-1">
          {["Confidence", "Colour harmony", "Occasion match"].map((l, i) => (
            <div key={l} className="flex items-center gap-1.5">
              <span className="w-14 font-mono text-[0.4rem] text-white/50">{l}</span>
              <span className="h-1 flex-1 rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-accent-2" style={{ width: `${80 - i * 12}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <span className="mt-auto font-mono text-[0.42rem] text-white/40">Illustrative interface — values are not project data</span>
    </div>
  );
}
