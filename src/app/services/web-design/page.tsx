import type { Metadata } from "next";
import { Check, Monitor, Smartphone, Tablet } from "lucide-react";
import { faqsFor } from "@/data/faqs";
import { getVisibleProjects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { DesignProcess } from "@/components/infographics/flows";
import { WebsiteAnatomy } from "@/components/infographics/website-anatomy";
import { MethodRow, VisualFrame } from "@/components/sections/method-row";
import { ProjectCard } from "@/components/portfolio/project-card";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = createPageMetadata({
  title: "Website Design Services",
  description:
    "Business website design shaped around your audience and goals: discovery, information architecture, wireframes, responsive UI, interactive prototypes and developer-ready handoff.",
  path: "/services/web-design",
});

const problems = [
  { title: "Unclear messaging", text: "Visitors can't tell what you do or who it's for within the first screen." },
  { title: "Outdated layouts", text: "The design undersells a business that has moved on." },
  { title: "Difficult navigation", text: "Important pages are buried, labels are vague, mobile menus frustrate." },
  { title: "Inconsistent experience", text: "Every page looks slightly different, eroding trust." },
  { title: "Low-confidence conversion paths", text: "People are interested but unsure how — or why — to get in touch." },
];

const deliverables = [
  { name: "Discovery summary", detail: "Goals, audiences, constraints and success criteria in one agreed document." },
  { name: "Sitemap", detail: "Every page, its purpose and how pages connect." },
  { name: "Page hierarchy", detail: "The order of content on each key page." },
  { name: "Wireframes", detail: "Low-fidelity layouts for key pages and interactions." },
  { name: "UI design", detail: "High-fidelity screens in your visual language." },
  { name: "Responsive states", detail: "Mobile, tablet and desktop layouts designed explicitly." },
  { name: "Design tokens & components", detail: "Colour, type, spacing and reusable components." },
  { name: "Interactive prototype", detail: "Clickable flows to review before any code is written." },
];

const clientNeeds = [
  "Business context and what success looks like",
  "Your target audiences and their key questions",
  "Service or product details",
  "Brand assets — logo, colours, fonts, imagery",
  "Existing content, even if rough",
  "Reference sites you like (and dislike)",
  "One decision-maker for approvals",
  "Consolidated review feedback at each stage",
];

function DesignLayers() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[5/4] w-full max-w-lg">
      <div className="absolute top-0 left-0 w-[62%] rotate-[-4deg] rounded-xl border border-line bg-white p-4 shadow-sm">
        <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted">01 · Sitemap</p>
        <div className="mt-3 flex flex-col items-center gap-2">
          <span className="h-4 w-16 rounded bg-ink" />
          <span className="h-3 w-px bg-line-strong" />
          <div className="flex gap-2">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="h-3.5 w-9 rounded bg-tint" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-[22%] left-[20%] w-[62%] rotate-[2deg] rounded-xl border border-line bg-white p-4 shadow-md">
        <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted">02 · Wireframe</p>
        <div className="mt-3 space-y-1.5">
          <span className="block h-2.5 w-3/4 rounded-sm bg-line-strong" />
          <span className="block h-2.5 w-1/2 rounded-sm bg-line-strong" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {[0, 1, 2].map((k) => (
              <span key={k} className="h-8 rounded-sm border border-dashed border-line-strong" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-[62%] rotate-[-1deg] rounded-xl border border-accent/30 bg-white p-4 shadow-[0_30px_60px_-30px_rgb(21_94_239/0.6)]">
        <p className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">03 · Interface</p>
        <div className="mt-3 space-y-1.5">
          <span className="block h-2.5 w-3/4 rounded-sm bg-ink" />
          <span className="block h-2.5 w-1/2 rounded-sm bg-ink" />
          <span className="block h-3.5 w-14 rounded-full bg-accent" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <span className="h-8 rounded-sm bg-tint" />
            <span className="h-8 rounded-sm bg-accent-2/40" />
            <span className="h-8 rounded-sm bg-tint" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WebDesignPage() {
  const related = getVisibleProjects()
    .filter((p) => p.services.includes("Web Design"))
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow="Service 01 · Web Design"
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Web Design", href: "/services/web-design" },
        ]}
        title="Web design shaped around your business, your audience and the action you want people to take."
        intro="We structure your content, shape useful journeys and create responsive interfaces that help visitors understand what you offer and what to do next."
        actions={
          <>
            <ButtonLink href="/contact?service=web-design" track={{ event: "primary_cta_click", props: { placement: "web_design_hero", cta_label: "Start a Web Design Project" } }}>
              Start a Web Design Project
            </ButtonLink>
            <ButtonLink href="#anatomy" variant="secondary" arrow={false}>
              See how a page is structured
            </ButtonLink>
          </>
        }
        visual={<DesignLayers />}
      />

      <Section tone="white" labelledBy="solve-title">
        <SectionHeader index="01" eyebrow="What web design solves" id="solve-title" align="split" title="Design is how a business gets understood." intro="Visual polish matters, but it comes last. These are the problems good web design actually fixes." />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {problems.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }} className="bg-white p-6">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="method-title">
        <SectionHeader index="02" eyebrow="Design methodology" id="method-title" align="split" title="Six steps from brief to build-ready." intro="Select a step to see what happens and what you receive." />
        <div data-reveal className="rounded-[1.25rem] border border-line bg-white p-5 sm:p-8 lg:p-12">
          <DesignProcess />
        </div>
      </Section>

      <Section tone="white" labelledBy="deep-title">
        <SectionHeader index="03" eyebrow="Inside each step" id="deep-title" title="What the work actually involves." />
        <MethodRow
          index="3.1"
          title="Research & discovery"
          text="Before designing anything we learn how your business wins customers, who visits the site and what they need to decide. Research is proportionate: a focused set of conversations and reviews, not a months-long study."
          points={["Stakeholder conversation and goals", "Audience questions and objections", "Review of your current site and competitors", "Agreed success criteria"]}
          visual={
            <VisualFrame label="Discovery prompts">
              <ul className="grid gap-3 sm:grid-cols-2">
                {["Who must this website convince?", "What should a visitor do next?", "What do customers always ask?", "What makes you different, in one sentence?"].map((q) => (
                  <li key={q} className="rounded-lg border border-line bg-canvas p-4 text-sm text-ink-soft">
                    <span className="mb-2 block font-mono text-[0.62rem] text-accent">QUESTION</span>“{q}”
                  </li>
                ))}
              </ul>
            </VisualFrame>
          }
        />
        <MethodRow
          flip
          index="3.2"
          title="Information architecture"
          text="Information architecture is the organisation of your content into pages and paths. We map it before visual design so navigation reflects how visitors decide, not how the organisation is structured internally."
          points={["Sitemap and page purposes", "Navigation labels that describe destinations", "Content hierarchy for each key page", "User journeys to the primary action"]}
          visual={
            <VisualFrame label="Sitemap">
              <div className="flex flex-col items-center">
                <span className="rounded-md bg-ink px-4 py-1.5 text-sm text-white">Home</span>
                <span aria-hidden="true" className="h-5 w-px bg-line-strong" />
                <div className="grid w-full grid-cols-2 gap-2 border-t border-line-strong pt-4 sm:grid-cols-4">
                  {[
                    ["Services", "Service A", "Service B"],
                    ["Work", "Case studies"],
                    ["About", "Process"],
                    ["Contact", "Thank you"],
                  ].map(([top, ...children]) => (
                    <div key={top} className="text-center">
                      <span className="block rounded-md border border-accent/40 bg-tint px-2 py-1.5 text-sm font-medium text-accent-deep">{top}</span>
                      {children.map((c) => (
                        <span key={c} className="mt-1.5 block rounded-md border border-dashed border-line-strong px-2 py-1 text-xs text-muted">
                          {c}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          index="3.3"
          title="Wireframing"
          text="Wireframes are deliberately plain. Without colour or imagery, the conversation stays on what matters at this stage: content order, calls to action and how interactions behave."
          points={["Key-page layouts in low fidelity", "Content priority made visible", "Interaction and state notes", "Cheap to change — and changed freely"]}
          visual={
            <VisualFrame label="Wireframe · service page">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="h-3 w-16 rounded bg-line-strong" />
                  <span className="h-5 w-20 rounded-full border-2 border-dashed border-line-strong" />
                </div>
                <span className="block h-5 w-3/4 rounded bg-line-strong" />
                <span className="block h-2 w-1/2 rounded bg-line" />
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {["Problem", "Approach", "Deliverables"].map((l) => (
                    <div key={l} className="flex h-20 items-end rounded-md border-2 border-dashed border-line-strong p-2 font-mono text-[0.6rem] text-muted">
                      {l}
                    </div>
                  ))}
                </div>
                <div className="flex h-10 items-center justify-center rounded-md border-2 border-dashed border-accent/40 font-mono text-[0.62rem] text-accent">CTA · Start a project</div>
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          flip
          index="3.4"
          title="Interface design"
          text="The approved structure becomes a considered interface: typography that reads well, a restrained colour system and components that behave consistently on every page."
          points={["Typography scale and colour system", "Reusable components with all states", "Accessible contrast and focus styles", "Imagery and iconography direction"]}
          visual={
            <VisualFrame label="Design tokens">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  {[
                    ["Display", "text-2xl font-semibold"],
                    ["Heading", "text-lg font-semibold"],
                    ["Body", "text-sm"],
                    ["LABEL", "font-mono text-[0.65rem] tracking-widest"],
                  ].map(([l, c]) => (
                    <p key={l} className={`${c} text-ink`}>
                      {l}
                    </p>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {["bg-night", "bg-accent", "bg-accent-2", "bg-tint", "bg-canvas", "bg-line", "bg-muted", "bg-white"].map((c) => (
                    <span key={c} className={`aspect-square rounded-md border border-line ${c}`} />
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full bg-accent px-4 py-2 text-sm text-white">Primary</span>
                <span className="rounded-full border border-line-strong px-4 py-2 text-sm text-ink">Secondary</span>
                <span className="rounded-full bg-accent/60 px-4 py-2 text-sm text-white">Loading…</span>
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          index="3.5"
          title="Responsive design"
          text="We design mobile, tablet and desktop layouts explicitly rather than letting a desktop page shrink. Navigation, tables and diagrams each get a small-screen treatment that keeps their meaning."
          points={["Mobile-first content order", "Touch-friendly navigation and targets", "Readable type at every width", "Diagrams that reflow, not shrink"]}
          visual={
            <VisualFrame label="One design, three layouts">
              <div aria-hidden="true" className="flex items-end justify-center gap-3 sm:gap-5">
                {[
                  { Icon: Smartphone, w: "w-12 sm:w-16", h: "h-24 sm:h-28", cols: "grid-cols-1" },
                  { Icon: Tablet, w: "w-20 sm:w-28", h: "h-28 sm:h-36", cols: "grid-cols-2" },
                  { Icon: Monitor, w: "w-32 sm:w-48", h: "h-24 sm:h-32", cols: "grid-cols-3" },
                ].map(({ Icon, w, h, cols }) => (
                  <div key={w} className="flex flex-col items-center gap-2">
                    <div className={`${w} ${h} grid ${cols} content-start gap-1 rounded-lg border-2 border-ink/80 p-1.5`}>
                      <span className="col-span-full h-2 rounded-sm bg-ink/70" />
                      <span className="col-span-full h-4 rounded-sm bg-accent/70" />
                      <span className="h-5 rounded-sm bg-tint" />
                      <span className="h-5 rounded-sm bg-tint" />
                      <span className="h-5 rounded-sm bg-tint" />
                    </div>
                    <Icon className="size-4 text-muted" />
                  </div>
                ))}
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          flip
          index="3.6"
          title="Prototype & handoff"
          text="A clickable prototype lets you experience the site before it's built. Once approved, the design is documented so the build matches it exactly — whether we build it or your team does."
          points={["Clickable key flows", "Component states documented", "Spacing, type and colour tokens", "Responsive rules and annotations"]}
          visual={
            <VisualFrame label="Handoff package" dark>
              <ul className="space-y-2 font-mono text-[0.78rem]">
                {["tokens/colour.ts", "tokens/typography.ts", "components/button · 5 states", "components/navigation · desktop + mobile", "pages/home · 3 breakpoints", "prototype · key flows"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-white/80">
                    <Check aria-hidden="true" className="size-3.5 text-accent-2" />
                    {f}
                  </li>
                ))}
              </ul>
            </VisualFrame>
          }
        />
      </Section>

      <Section id="anatomy" tone="canvas" labelledBy="anatomy-title">
        <SectionHeader
          index="04"
          eyebrow="Interactive · website anatomy"
          id="anatomy-title"
          align="split"
          title="Every section of a page answers a visitor's question."
          intro="This is how we think about a business homepage. Select a region to see the question it answers and what it needs to contain."
        />
        <div data-reveal>
          <WebsiteAnatomy />
        </div>
      </Section>

      <Section tone="white" labelledBy="deliverables-title">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader index="05" eyebrow="Deliverables" id="deliverables-title" title="What you receive." className="lg:mb-10" />
            <dl className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {deliverables.map((d) => (
                <div key={d.name} className="bg-white p-5">
                  <dt className="flex items-center gap-2 font-semibold text-ink">
                    <Check aria-hidden="true" className="size-4 text-accent" />
                    {d.name}
                  </dt>
                  <dd className="mt-1.5 text-sm text-muted">{d.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <SectionHeader index="06" eyebrow="What we need from you" id="needs-title" title="Your part of the process." className="lg:mb-10" />
            <ol className="space-y-3">
              {clientNeeds.map((n, i) => (
                <li key={n} className="flex items-center gap-4 rounded-lg border border-line bg-canvas px-4 py-3 text-ink-soft">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {n}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="canvas" labelledBy="related-title">
          <SectionHeader index="07" eyebrow="Related work" id="related-title" title="Design work where our contribution is clearly stated." />
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((p) => (
              <div key={p.slug} data-reveal>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </Section>
      )}

      <FaqSection items={faqsFor("web-design")} title="Web design questions." />
      <FinalCta title="Ready to give your business a clearer digital presence?" cta="Start a Web Design Project" href="/contact?service=web-design" />
    </>
  );
}
