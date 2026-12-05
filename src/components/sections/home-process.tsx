import { processStages } from "@/data/process";
import { Section, SectionHeader } from "@/components/layout/section";
import { ArrowLink } from "@/components/ui/button";
import { ProjectTimeline } from "@/components/infographics/project-timeline";

export function HomeProcess() {
  return (
    <Section tone="dark" labelledBy="process-title" className="overflow-hidden">
      <div aria-hidden="true" className="grid-lines-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="relative">
        <SectionHeader
          index="06"
          eyebrow="Our approach"
          id="process-title"
          tone="dark"
          align="split"
          title="One clear process from first brief to launch."
          intro="Decisions, deliverables and responsibilities are visible at every stage — including what we need from you. Scope, schedule and pricing are agreed after we understand your requirements."
          aside={
            <div className="mt-6">
              <ArrowLink href="/process" tone="dark">
                See the full process
              </ArrowLink>
            </div>
          }
        />
        <ProjectTimeline stages={processStages} />
      </div>
    </Section>
  );
}
