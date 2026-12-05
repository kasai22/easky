import type { Metadata } from "next";
import type { ReactNode } from "react";
import { processStages } from "@/data/process";
import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeader } from "@/components/layout/section";
import { ProjectTimeline } from "@/components/infographics/project-timeline";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandName } from "@/components/brand/brand-name";

export const metadata: Metadata = createPageMetadata({
  title: "Our Website Design & Development Process",
  description:
    "Six stages from requirement to launch: discover, define, design, develop, validate and launch, with clear responsibilities, reviews and milestones at each step.",
  path: "/process",
});

const commitments = [
  { title: "One structured brief", text: "Requirements are written down and agreed before design starts, so everyone works from the same document." },
  { title: "Reviews at defined points", text: "You review at the end of each stage, not continuously. Feedback is consolidated so decisions stay clear." },
  { title: "Visible progress", text: "Designs are shared as prototypes and builds on a private staging link, so you never have to imagine progress." },
  { title: "A real handover", text: "You receive access, documentation and notes on how to edit and maintain the website." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        crumbs={[{ label: "Process", href: "/process" }]}
        title="A clear path from business requirement to launched website."
        intro="Every project follows the same six stages. Each one has an owner, a deliverable, a review and a milestone, so you always know where the project stands and what happens next."
      />

      <Section tone="dark" labelledBy="timeline-title">
        <SectionHeader tone="dark" eyebrow="At a glance" id="timeline-title" title="Six stages, each ending in an agreed milestone." />
        <ProjectTimeline stages={processStages} tone="dark" />
      </Section>

      <Section tone="white" labelledBy="stages-title">
        <SectionHeader eyebrow="Stage by stage" id="stages-title" title="Who does what, and what you receive." intro="Responsibilities are shared. The studio leads the work; your input at the right moments keeps the project on schedule." />
        <ol className="space-y-6">
          {processStages.map((stage) => (
            <li key={stage.id} id={stage.id} data-reveal className="scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] border border-line">
              <article aria-labelledby={`${stage.id}-title`} className="grid lg:grid-cols-12">
                <div className="border-b border-line bg-canvas p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
                  <p className="font-mono text-xs text-accent">Stage {stage.index}</p>
                  <h3 id={`${stage.id}-title`} className="mt-2 text-h3 font-semibold text-ink">
                    {stage.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{stage.summary}</p>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div>
                      <dt className="eyebrow text-muted">Review</dt>
                      <dd className="mt-1 text-ink-soft">{stage.review}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-muted">Milestone</dt>
                      <dd className="mt-1 inline-flex rounded-full bg-tint px-3 py-1 font-medium text-accent-deep">{stage.milestone}</dd>
                    </div>
                  </dl>
                </div>
                <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-3 lg:col-span-8">
                  <StageList title={<BrandName />} items={stage.studio} />
                  <StageList title="You" items={stage.client} />
                  <StageList title="Deliverables" items={stage.deliverables} accent />
                  <p className="border-t border-line pt-4 text-sm text-muted md:col-span-3">
                    <span className="font-medium text-ink">Next: </span>
                    {stage.next}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="canvas" labelledBy="commitments-title">
        <SectionHeader
          align="split"
          eyebrow="Working together"
          id="commitments-title"
          title="How we keep projects predictable."
          aside={
            <p className="text-lead text-muted">
              Scope, schedule and pricing depend on what your website needs. They are confirmed in a written proposal after the requirements are understood, not before.
            </p>
          }
        />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <li key={c.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }} className="bg-white p-6">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta title="Ready to start with discovery?" text="Share your goals and current situation. The first step is a conversation to understand what your website needs to do." />
    </>
  );
}

function StageList({ title, items, accent = false }: { title: ReactNode; items: string[]; accent?: boolean }) {
  return (
    <div>
      <h4 className="eyebrow text-muted">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
            <span aria-hidden="true" className={accent ? "mt-2 size-1.5 shrink-0 rounded-full bg-accent" : "mt-2.5 h-px w-3 shrink-0 bg-line-strong"} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
