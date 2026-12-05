import { servicePillars } from "@/data/services";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { DesignProcess, DevelopmentArchitecture } from "@/components/infographics/flows";

export function HomeSolutions() {
  const [design, development] = servicePillars;
  return (
    <>
      <Section tone="canvas" labelledBy="solutions-title" className="pb-0 sm:pb-0 lg:pb-0">
        <SectionHeader
          index="03"
          eyebrow="Our two core solutions"
          id="solutions-title"
          align="split"
          title="Two disciplines. One accountable process."
          intro="We deliberately offer two services, not twelve. Take them together for a complete website, or separately when you already have one half covered."
        />
      </Section>

      <Section tone="canvas" labelledBy="pillar-design" className="pt-0 sm:pt-0 lg:pt-0">
        <div className="grid gap-12 rounded-[1.25rem] border border-line bg-white p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div data-reveal className="lg:col-span-4">
            <p className="font-mono text-sm text-accent">Solution A · {design.index}</p>
            <h3 id="pillar-design" className="mt-3 text-h2 font-semibold text-ink">
              {design.name}
            </h3>
            <p className="mt-5 leading-relaxed text-muted">{design.description}</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-ink-soft">
              {design.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-px w-2.5 shrink-0 bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
            <ButtonLink href={design.href} variant="secondary" className="mt-9">
              {design.cta}
            </ButtonLink>
          </div>
          <div className="lg:col-span-8 lg:border-l lg:border-line lg:pl-12">
            <p className="eyebrow mb-8 text-muted">Interactive · the design workflow</p>
            <DesignProcess />
          </div>
        </div>

        <div className="on-dark mt-6 grid gap-12 rounded-[1.25rem] bg-night p-6 text-white sm:p-10 lg:grid-cols-12 lg:p-14">
          <div data-reveal className="lg:col-span-4">
            <p className="font-mono text-sm text-accent-2">Solution B · {development.index}</p>
            <h3 className="mt-3 text-h2 font-semibold">{development.name}</h3>
            <p className="mt-5 leading-relaxed text-muted-dark">{development.description}</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80">
              {development.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-px w-2.5 shrink-0 bg-accent-2" />
                  {c}
                </li>
              ))}
            </ul>
            <ButtonLink href={development.href} variant="light" className="mt-9">
              {development.cta}
            </ButtonLink>
          </div>
          <div className="lg:col-span-8 lg:border-l lg:border-white/10 lg:pl-12">
            <p className="eyebrow mb-8 text-muted-dark">Interactive · the build architecture</p>
            <DevelopmentArchitecture />
          </div>
        </div>
      </Section>
    </>
  );
}
