import { Section, SectionHeader } from "@/components/layout/section";
import { SolutionFlow } from "@/components/infographics/flows";

export function HomeBridge() {
  return (
    <Section tone="white" labelledBy="bridge-title">
      <SectionHeader
        index="04"
        eyebrow="How design and development work together"
        id="bridge-title"
        align="split"
        title="Seven stages, one continuous thread."
        intro="Select any stage to see what happens and what you receive. The overlap at the design system is the point: it is where design intent becomes code, and where split teams usually lose it."
      />
      <div data-reveal className="rounded-[1.25rem] border border-line bg-canvas p-5 sm:p-8 lg:p-12">
        <SolutionFlow />
      </div>
    </Section>
  );
}
