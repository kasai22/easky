import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { engagementModels, outOfScope, projectTypes, servicePillars } from "@/data/services";
import { faqsFor } from "@/data/faqs";
import { getVisibleProjects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ServiceBoundary } from "@/components/infographics/service-boundary";
import { ProjectCard } from "@/components/portfolio/project-card";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = createPageMetadata({
  title: "Web Design & Web Development Services",
  description:
    "Two connected services: web design (strategy, structure, UI, prototype) and web development (responsive build, CMS, integrations, launch). Compare what each covers and how to engage.",
  path: "/services",
});

const comparison: Array<{ item: string; design: boolean | string; development: boolean | string }> = [
  { item: "Discovery, goals and audience", design: true, development: "Technical constraints" },
  { item: "Sitemap and user journeys", design: true, development: false },
  { item: "Wireframes and responsive UI", design: true, development: false },
  { item: "Clickable prototype", design: true, development: false },
  { item: "Design system and tokens", design: "Specified", development: "Implemented" },
  { item: "Components and page build", design: false, development: true },
  { item: "CMS, forms and integrations", design: false, development: true },
  { item: "Technical SEO and performance", design: "Content structure", development: true },
  { item: "Testing and deployment", design: "Design review", development: true },
  { item: "Handover", design: "Design files", development: "Code, access, editing" },
];

const chooser = [
  { situation: "You have no website, or the current one needs rethinking", choose: "Design + Development", href: "/contact?service=complete-website" },
  { situation: "You have a developer or in-house team who will build it", choose: "Web Design", href: "/contact?service=web-design" },
  { situation: "You have approved designs that need a reliable build", choose: "Web Development", href: "/contact?service=web-development" },
  { situation: "The site works but looks dated or confuses visitors", choose: "Website redesign", href: "/contact?service=redesign" },
  { situation: "You're not sure yet", choose: "A discovery conversation", href: "/contact?service=not-sure" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="inline-flex items-center gap-1.5 text-accent">
        <Check aria-hidden="true" className="size-4" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (value === false)
    return (
      <span className="text-line-strong">
        <Minus aria-hidden="true" className="size-4" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="text-sm text-ink-soft">{value}</span>;
}

export default function ServicesPage() {
  const examples = getVisibleProjects()
    .filter((p) => p.services.includes("Web Development"))
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow="Services"
        crumbs={[{ label: "Services", href: "/services" }]}
        title="Two services that work best as one."
        intro="Web design decides what the website should say and how people move through it. Web development makes it real, fast and maintainable. We offer both — together or separately — with one accountable lead."
        actions={
          <>
            <ButtonLink href="/contact" track={{ event: "primary_cta_click", props: { placement: "services_hero", cta_label: "Start a Project" } }}>
              Start a Project
            </ButtonLink>
            <ButtonLink href="#compare" variant="secondary" arrow={false}>
              Compare the services
            </ButtonLink>
          </>
        }
      />

      <Section tone="white" labelledBy="philosophy-title">
        <SectionHeader
          index="01"
          eyebrow="Our service philosophy"
          id="philosophy-title"
          align="split"
          title="Fewer services, done thoroughly."
          intro="We don't sell marketing retainers, apps or IT support. Focusing on websites means every engagement gets the full process — and you always know exactly what you're buying."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {servicePillars.map((pillar) => (
            <article
              key={pillar.slug}
              data-reveal
              className={pillar.slug === "web-development" ? "on-dark group rounded-[1.25rem] bg-night p-8 text-white sm:p-10" : "group rounded-[1.25rem] border border-line bg-canvas p-8 sm:p-10"}
            >
              <p className={pillar.slug === "web-development" ? "font-mono text-sm text-accent-2" : "font-mono text-sm text-accent"}>{pillar.index}</p>
              <h2 className="mt-3 text-h2 font-semibold">{pillar.name}</h2>
              <p className={pillar.slug === "web-development" ? "mt-2 font-medium text-white/90" : "mt-2 font-medium text-ink"}>{pillar.headline}</p>
              <p className={pillar.slug === "web-development" ? "mt-4 leading-relaxed text-muted-dark" : "mt-4 leading-relaxed text-muted"}>{pillar.description}</p>
              <p className={pillar.slug === "web-development" ? "eyebrow mt-8 text-muted-dark" : "eyebrow mt-8 text-muted"}>You receive</p>
              <ul className="mt-3 space-y-2">
                {pillar.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2.5">
                    <Check aria-hidden="true" className={pillar.slug === "web-development" ? "size-4 text-accent-2" : "size-4 text-accent"} />
                    {o}
                  </li>
                ))}
              </ul>
              <ButtonLink href={pillar.href} variant={pillar.slug === "web-development" ? "light" : "primary"} className="mt-9">
                {pillar.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="boundary-title">
        <SectionHeader
          index="02"
          eyebrow="How they relate"
          id="boundary-title"
          align="split"
          title="Where design ends, development begins — and where they overlap."
          intro="The shared ground in the middle is where most website projects go wrong. When the same lead owns both sides, nothing is lost in translation."
        />
        <div data-reveal>
          <ServiceBoundary />
        </div>
      </Section>

      <Section id="compare" tone="white" labelledBy="compare-title">
        <SectionHeader index="03" eyebrow="Service comparison" id="compare-title" title="What each service covers." />
        <div data-reveal className="relative overflow-x-auto rounded-[var(--radius-card)] border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">Comparison of Web Design and Web Development deliverables</caption>
            <thead>
              <tr className="bg-night text-white">
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-wider">
                  Work
                </th>
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-wider">
                  Web Design
                </th>
                <th scope="col" className="px-5 py-4 font-mono text-xs font-medium uppercase tracking-wider">
                  Web Development
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.item} className="border-t border-line even:bg-canvas/60">
                  <th scope="row" className="px-5 py-4 font-medium text-ink">
                    {row.item}
                  </th>
                  <td className="px-5 py-4">
                    <Cell value={row.design} />
                  </td>
                  <td className="px-5 py-4">
                    <Cell value={row.development} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="types-title">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader index="04" eyebrow="Typical project types" id="types-title" title="What we're usually asked to build." className="lg:mb-10" />
            <ul className="divide-y divide-line border-y border-line">
              {projectTypes.map((t, i) => (
                <li key={t.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 50}ms` }} className="flex items-baseline gap-5 py-4">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-medium text-ink">{t.name}</span>
                    <span className="text-sm text-muted">{t.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader index="05" eyebrow="Engagement options" id="engagement-title" title="Ways to work together." className="lg:mb-10" />
            <ol className="space-y-3">
              {engagementModels.map((m, i) => (
                <li key={m.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }} className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-semibold text-ink">{m.name}</h3>
                  <p className="mt-1.5 text-sm text-muted">
                    <span className="font-medium text-ink-soft">When: </span>
                    {m.when}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    <span className="font-medium text-ink-soft">Structure: </span>
                    {m.structure}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted">We don&apos;t publish fixed packages: every proposal states its assumptions, exclusions and milestones after we understand the requirements.</p>
          </div>
        </div>
      </Section>

      <Section tone="dark" labelledBy="choose-title">
        <SectionHeader index="06" eyebrow="Choosing an engagement" id="choose-title" tone="dark" align="split" title="Which one do you need?" intro="Start from your situation. Each option opens the enquiry form with the right service preselected." />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10">
          {chooser.map((c) => (
            <li key={c.choose} className="bg-night">
              <Link href={c.href} className="group grid items-center gap-3 p-6 transition-colors hover:bg-night-2 sm:grid-cols-[1fr_auto_16rem]">
                <span className="text-white/80">{c.situation}</span>
                <ArrowRight aria-hidden="true" className="hidden size-4 text-accent-2 transition-transform group-hover:translate-x-1 sm:block" />
                <span className="font-semibold text-white group-hover:text-accent-2">{c.choose}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-xl border border-white/10 p-6">
          <p className="eyebrow text-muted-dark">Not offered</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            To stay focused, we don&apos;t offer: {outOfScope.join(" · ")}. If you need these, we&apos;re happy to suggest where to look.
          </p>
        </div>
      </Section>

      {examples.length > 0 && (
        <Section tone="canvas" labelledBy="examples-title">
          <SectionHeader index="07" eyebrow="Project examples" id="examples-title" title="Design and development, delivered together." />
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {examples.map((p) => (
              <div key={p.slug} data-reveal>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </Section>
      )}

      <FaqSection items={faqsFor("services")} />
      <FinalCta title="Not sure which service fits? Start with a conversation." />
    </>
  );
}
