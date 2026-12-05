import { Compass, PenTool, Code2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/section";

const pillars = [
  {
    icon: Compass,
    index: "01",
    title: "Understand the problem",
    lead: "We start with your business, not a template.",
    details: ["Goals and success criteria", "Audiences and what they need to decide", "Content, constraints and existing systems"],
  },
  {
    icon: PenTool,
    index: "02",
    title: "Design the experience",
    lead: "Structure first, then a clear, credible interface.",
    details: ["Sitemap and user journeys", "Wireframes and responsive UI", "A prototype you can click through"],
  },
  {
    icon: Code2,
    index: "03",
    title: "Build the solution",
    lead: "The same thinking carried into working code.",
    details: ["Reusable, typed components", "Forms, CMS and integrations", "Tested, deployed and handed over"],
  },
];

export function HomeIntro() {
  return (
    <Section tone="canvas" labelledBy="intro-title">
      <SectionHeader
        index="01"
        eyebrow="What we do"
        id="intro-title"
        align="split"
        title="More than a website. A better way to do business digitally."
        intro="Most website projects split thinking from building — a designer hands over files, a developer interprets them, and the business goal gets lost between the two. eaSKy keeps understanding, design and development in one connected loop, led by one accountable person."
      />

      <ol className="relative grid gap-4 lg:grid-cols-3 lg:gap-0">
        <span aria-hidden="true" className="absolute top-[3.25rem] right-[16%] left-[16%] hidden h-px bg-[repeating-linear-gradient(90deg,var(--color-accent)_0_6px,transparent_6px_12px)] opacity-50 lg:block" />
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <li key={p.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }} className="group relative">
              <div
                tabIndex={0}
                className="relative h-full border-line bg-white p-7 transition-all duration-500 ease-[var(--ease-out-soft)] hover:z-10 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(7_26_51/0.35)] focus-visible:z-10 max-lg:rounded-[var(--radius-card)] max-lg:border lg:border-y lg:border-l lg:p-9 lg:last:border-r lg:first:rounded-l-[var(--radius-card)] lg:last:rounded-r-[var(--radius-card)]"
              >
                <div className="flex items-center justify-between">
                  <span className="relative z-10 flex size-12 items-center justify-center rounded-xl bg-tint text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white group-focus-within:bg-accent group-focus-within:text-white">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-sm text-muted">{p.index}</span>
                </div>
                <h3 className="mt-8 text-h3 font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.lead}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6 transition-all duration-500 lg:translate-y-2 lg:opacity-70 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                  {p.details.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-[0.94rem] text-ink-soft">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
