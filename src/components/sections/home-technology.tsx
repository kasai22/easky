import { techLayers } from "@/data/technology";
import { Section, SectionHeader } from "@/components/layout/section";
import { TechnologyStack } from "@/components/infographics/technology-stack";

export function HomeTechnology() {
  return (
    <Section tone="dark" labelledBy="tech-title" className="border-t border-white/5">
      <SectionHeader
        index="07"
        eyebrow="Technology ecosystem"
        id="tech-title"
        tone="dark"
        align="split"
        title="A modern stack, chosen for maintainability."
        intro="Each layer has a job. We use these tools because they make websites faster, easier to change and safer to run — and we only list what we genuinely work with."
      />
      <TechnologyStack layers={techLayers} />
    </Section>
  );
}
