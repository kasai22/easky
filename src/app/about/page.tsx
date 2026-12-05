import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ServiceBoundary } from "@/components/infographics/service-boundary";
import { FinalCta } from "@/components/sections/final-cta";
import { BrandName } from "@/components/brand/brand-name";

export const metadata: Metadata = createPageMetadata({
  title: "About — Founder-Led Web Design & Development",
  description:
    "eaSKy Technology Studio is a founder-led studio that combines product design, UX research and front-end development to turn business requirements into reliable websites.",
  path: "/about",
});

const principles = [
  { title: "Understand before designing", text: "Every project starts with the business problem, the audience and the constraints, not with a visual style." },
  { title: "Structure before decoration", text: "Information architecture and content hierarchy are settled first. Visual design then makes that structure clear." },
  { title: "Design that can be built", text: "Designs are specified as components and states so development is predictable and the result matches the approval." },
  { title: "Honest scope and claims", text: "We say what is included, what is not, and what results depend on. No guaranteed rankings, no invented numbers." },
  { title: "Accessible by default", text: "Semantic markup, keyboard access, readable contrast and reduced-motion support are part of the build, not extras." },
  { title: "Maintainable after launch", text: "Clean code, documented decisions and a structured handover so the website stays useful after we finish." },
];

const background = [
  { org: "Onliest", focus: "UX design for an AI recommendation product" },
  { org: "ONDL", focus: "Product ownership and UX for logistics software" },
  { org: "Sweya Infotech", focus: "UX research and design, including public-sector work" },
  { org: "Oracle", focus: "Earlier professional experience" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={<>About <BrandName full /></>}
        crumbs={[{ label: "About", href: "/about" }]}
        title="A founder-led studio that connects design thinking with development."
        intro={
          <>
            <p>
              {siteConfig.name} designs and builds websites for businesses that need more than a template. The work starts with understanding the problem, then moves through structure, design and a careful
              build.
            </p>
          </>
        }
      />

      <Section tone="white" labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow text-accent">Why the studio exists</p>
            <h2 id="story-title" className="mt-4 text-h2 font-semibold text-ink">
              Many websites look finished but don&apos;t do their job.
            </h2>
          </div>
          <div className="space-y-5 text-lead text-ink-soft lg:col-span-7" data-reveal>
            <p>
              Businesses often get a website designed in one place and built in another, or assembled from a template that was never shaped around their customers. The result is unclear messaging,
              awkward journeys and a site that is difficult to update.
            </p>
            <p>
              {siteConfig.name} exists to close that gap. Design and development are handled as one connected process, so the decisions made in discovery carry through to the code that ships.
            </p>
            <p className="text-muted">We focus on two services, web design and web development, and do them carefully rather than offering everything.</p>
          </div>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="principles-title">
        <SectionHeader eyebrow="Principles" id="principles-title" title="How we work, in six commitments." />
        <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 50}ms` }} className="bg-white p-7">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" labelledBy="founder-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow text-accent">The founder</p>
            <h2 id="founder-title" className="mt-4 text-h2 font-semibold text-ink">
              {siteConfig.founder.name}
            </h2>
            <p className="mt-2 text-muted">{siteConfig.founder.title}</p>
            <p className="mt-6 leading-relaxed text-ink-soft">
              Every project is led directly by the founder, from the first requirements conversation to launch. The background combines product design, UX research and front-end engineering, which is
              why the studio treats design and development as one discipline.
            </p>
            <ButtonLink href={siteConfig.founder.portfolioUrl} external variant="secondary" className="mt-8">
              View the founder&apos;s portfolio
            </ButtonLink>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <div className="rounded-[var(--radius-card)] border border-line">
              <p className="eyebrow border-b border-line px-6 py-4 text-muted">Professional background</p>
              <ul className="divide-y divide-line">
                {background.map((b) => (
                  <li key={b.org} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-semibold text-ink">{b.org}</span>
                    <span className="text-sm text-muted sm:text-right">{b.focus}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line bg-canvas px-6 py-4 text-sm text-muted">
                Work done in these roles belongs to those organisations. Where it appears in our portfolio, it is labelled as a professional contribution with the role stated.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="focus-title">
        <SectionHeader eyebrow="Focus" id="focus-title" title="Two services, one connected process." intro="Web design defines what the website should be. Web development makes it real. You can engage us for either, or both." />
        <ServiceBoundary />
      </Section>

      <FinalCta />
    </>
  );
}
