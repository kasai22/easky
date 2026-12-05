import type { Metadata } from "next";
import { Check, Database, FileCode2, GitBranch, Globe, LayoutPanelTop, Mail, Rocket, Search, ShieldCheck, Webhook } from "lucide-react";
import { servicePillars } from "@/data/services";
import { faqsFor } from "@/data/faqs";
import { getVisibleProjects, isBuildProject } from "@/lib/projects";
import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { DevelopmentArchitecture } from "@/components/infographics/flows";
import { MethodRow, VisualFrame } from "@/components/sections/method-row";
import { ProjectCard } from "@/components/portfolio/project-card";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = createPageMetadata({
  title: "Website Development Services",
  description:
    "Responsive, maintainable website development with Next.js and React: component architecture, CMS and API integration, technical SEO, performance, testing and deployment.",
  path: "/services/web-development",
});

const principles = [
  { title: "Preserve design intent", text: "What was approved is what ships — spacing, states and responsive behaviour included." },
  { title: "Server-first, lean client", text: "Pages are rendered on the server or at build time; JavaScript is sent only where interaction needs it." },
  { title: "Typed and reusable", text: "TypeScript components and typed content catch mistakes before visitors do." },
  { title: "Built to be handed over", text: "Readable code, documented setup and accounts in your name." },
];

const qaMatrix = [
  { area: "Responsive", checks: "Phone, tablet and desktop widths; zoom and reflow" },
  { area: "Accessibility", checks: "Keyboard-only use, focus order, labels, contrast, reduced motion" },
  { area: "Forms", checks: "Required fields, invalid input, success and failure states, spam" },
  { area: "SEO", checks: "Titles, descriptions, canonical URLs, sitemap, structured data" },
  { area: "Performance", checks: "Mobile and desktop Lighthouse, image weight, layout shift" },
  { area: "Security", checks: "No secrets in the browser, HTTPS, input validation, headers" },
];

function ComponentTree() {
  const tree = [
    { name: "<Page>", depth: 0 },
    { name: "<Navbar />", depth: 1 },
    { name: "<Hero />", depth: 1 },
    { name: "<Button variant='primary' />", depth: 2 },
    { name: "<ServiceGrid />", depth: 1 },
    { name: "<ServiceCard /> × n", depth: 2 },
    { name: "<ContactForm />", depth: 1 },
    { name: "<Footer />", depth: 1 },
  ];
  return (
    <div aria-hidden="true" className="rounded-xl border border-white/10 bg-night-2 p-5 font-mono text-[0.8rem] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]">
      <div className="mb-4 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-3 text-[0.68rem] text-white/40">app/page.tsx</span>
      </div>
      <ul className="space-y-1.5">
        {tree.map((n, i) => (
          <li key={i} className="flex items-center gap-2" style={{ paddingLeft: `${n.depth * 1.25}rem` }}>
            {n.depth > 0 && <span className="h-px w-3 bg-white/20" />}
            <span className={n.depth === 0 ? "text-accent-2" : n.depth === 1 ? "text-white" : "text-white/60"}>{n.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WebDevelopmentPage() {
  const pillar = servicePillars[1];
  const related = getVisibleProjects().filter(isBuildProject).slice(0, 2);

  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Service 02 · Web Development"
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Web Development", href: "/services/web-development" },
        ]}
        title="A considered design deserves a reliable build."
        intro="We build responsive websites with reusable components, practical content structures and the integrations your project actually needs — fast to load, straightforward to maintain."
        actions={
          <>
            <ButtonLink href="/contact?service=web-development" variant="light" track={{ event: "primary_cta_click", props: { placement: "web_dev_hero", cta_label: "Discuss a Website Build" } }}>
              Discuss a Website Build
            </ButtonLink>
            <ButtonLink href="#architecture" variant="outline-light" arrow={false}>
              See the architecture
            </ButtonLink>
          </>
        }
        visual={<ComponentTree />}
      />

      <Section tone="white" labelledBy="philosophy-title">
        <SectionHeader index="01" eyebrow="Development philosophy" id="philosophy-title" align="split" title="Build what was designed. Ship only what's needed." intro="Slow or fragile pages, poor mobile behaviour, template limitations, hard-to-update content and disconnected forms usually trace back to how a site was built. These principles prevent them." />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="bg-white p-6">
              <span className="font-mono text-xs text-accent">P{i + 1}</span>
              <h3 className="mt-4 font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="capabilities-title">
        <SectionHeader index="02" eyebrow="Development capabilities" id="capabilities-title" title="What we build and connect." />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {pillar.capabilities.map((c, i) => (
            <li key={c} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 50}ms` }} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-4 text-[0.95rem] text-ink">
              <span className="font-mono text-[0.65rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="architecture" tone="dark" labelledBy="arch-title">
        <SectionHeader
          index="03"
          eyebrow="Interactive · front-end architecture"
          id="arch-title"
          tone="dark"
          align="split"
          title="Five layers, each with a clear job."
          intro="Select a layer to see what it does, which tools are involved and what you receive. Presentation, components, application logic, integrations and deployment stay separate — so changes stay small."
        />
        <DevelopmentArchitecture />
      </Section>

      <Section tone="white" labelledBy="practice-title">
        <SectionHeader index="04" eyebrow="How we build" id="practice-title" title="From components to production." />
        <MethodRow
          index="4.1"
          title="Component-based development"
          text="Every repeated element — buttons, cards, navigation, form fields, page sections — is built once as a typed component and reused. New pages are assembled from proven parts instead of rebuilt."
          points={["Consistent behaviour across pages", "Faster, safer changes later", "Accessible states built in once", "Content kept separate from presentation"]}
          visual={
            <VisualFrame label="One component, many uses">
              <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="rounded-lg border-2 border-accent bg-tint px-4 py-3 text-center">
                  <p className="font-mono text-xs text-accent-deep">&lt;ServiceCard /&gt;</p>
                  <p className="mt-1 text-[0.7rem] text-muted">title · summary · link</p>
                </div>
                <ul className="grid grid-cols-3 gap-2">
                  {["Home", "Services", "Contact"].map((p) => (
                    <li key={p} className="rounded-lg border border-line bg-canvas p-2.5">
                      <span className="font-mono text-[0.6rem] text-muted">{p}</span>
                      <span className="mt-2 block h-6 rounded border border-accent/40 bg-white" />
                      <span className="mt-1 block h-6 rounded border border-accent/40 bg-white" />
                    </li>
                  ))}
                </ul>
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          flip
          index="4.2"
          title="Responsive implementation"
          text="Layouts are built mobile-first with fluid type and spacing, then enhanced for larger screens. We test at real breakpoints and with zoom, so nothing overflows or hides."
          points={["Mobile-first CSS with design tokens", "Fluid typography and spacing", "Fixed image ratios to prevent layout shift", "Touch targets sized for comfortable use"]}
          visual={
            <VisualFrame label="Breakpoints">
              <ol className="space-y-2.5">
                {[
                  ["Mobile", "320–767px", "w-1/4"],
                  ["Tablet", "768–1023px", "w-1/2"],
                  ["Laptop", "1024–1439px", "w-3/4"],
                  ["Desktop", "1440px+", "w-full"],
                ].map(([name, range, w]) => (
                  <li key={name} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
                    <span className="text-sm text-ink">
                      {name}
                      <span className="block font-mono text-[0.62rem] text-muted">{range}</span>
                    </span>
                    <span className="h-3 rounded-full bg-canvas">
                      <span className={`block h-full rounded-full bg-gradient-to-r from-accent-2 to-accent ${w}`} />
                    </span>
                  </li>
                ))}
              </ol>
            </VisualFrame>
          }
        />
        <MethodRow
          index="4.3"
          title="API & CMS integration"
          text="Forms, email, content management and third-party services are connected on the server, where credentials stay private and input is validated. A CMS is added when your team needs to edit content — not by default."
          points={["Server-side form handling and validation", "Email delivery for enquiries", "Headless CMS where editing is needed", "Agreed third-party APIs and embeds"]}
          visual={
            <VisualFrame label="Integration map">
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="rounded-lg bg-ink px-3 py-6 text-center text-sm text-white">
                  <Globe aria-hidden="true" className="mx-auto mb-2 size-5 text-accent-2" />
                  Your website
                </div>
                <svg aria-hidden="true" viewBox="0 0 40 120" className="h-32 w-10">
                  {[15, 45, 75, 105].map((y) => (
                    <path key={y} d={`M0 60 C 20 60, 20 ${y}, 40 ${y}`} fill="none" className="flow-line stroke-accent/60" strokeWidth="1.2" />
                  ))}
                </svg>
                <ul className="space-y-2 text-sm">
                  {[
                    { Icon: Mail, l: "Email delivery" },
                    { Icon: Database, l: "CMS / content" },
                    { Icon: Webhook, l: "APIs" },
                    { Icon: Search, l: "Analytics" },
                  ].map(({ Icon, l }) => (
                    <li key={l} className="flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-ink-soft">
                      <Icon aria-hidden="true" className="size-4 text-accent" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </VisualFrame>
          }
        />
        <MethodRow
          flip
          index="4.4"
          title="Performance"
          text="We work towards Google's Core Web Vitals thresholds on representative mobile and desktop pages. These are quality targets we test against before launch, not guarantees for every device and network."
          points={["Optimised, responsive images", "Efficient font loading", "Minimal client-side JavaScript", "Static rendering wherever possible"]}
          visual={
            <VisualFrame label="Targets we test against">
              <dl className="grid gap-3 sm:grid-cols-3">
                {[
                  ["LCP", "≤ 2.5 s", "Largest content visible"],
                  ["INP", "≤ 200 ms", "Response to interaction"],
                  ["CLS", "≤ 0.1", "Visual stability"],
                ].map(([k, v, d]) => (
                  <div key={k} className="rounded-lg border border-line bg-canvas p-4">
                    <dt className="font-mono text-xs text-accent">{k}</dt>
                    <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">{v}</dd>
                    <dd className="mt-1 text-xs text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted">Google&apos;s published “good” thresholds. Results are measured per project and reported honestly.</p>
            </VisualFrame>
          }
        />
        <MethodRow
          index="4.5"
          title="SEO foundations"
          text="Search engines need clear structure. Every page gets a unique title and description, one descriptive heading, readable URLs, and accurate structured data. This is a technical foundation — not a ranking promise or an SEO campaign."
          points={["Unique titles, descriptions and canonical URLs", "Semantic headings and descriptive links", "XML sitemap and robots rules", "Open Graph previews and alt text"]}
          visual={
            <VisualFrame label="Per-page metadata" dark>
              <pre className="overflow-x-auto font-mono text-[0.74rem] leading-relaxed text-white/80">
                {`<title>Web Design Services | Your Business</title>
<meta name="description" content="…" />
<link rel="canonical" href="https://…/services" />
<meta property="og:image" content="…/og.png" />
<script type="application/ld+json">{ "@type": … }</script>`}
              </pre>
            </VisualFrame>
          }
        />
      </Section>

      <Section tone="canvas" labelledBy="qa-title">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader index="05" eyebrow="Testing & quality assurance" id="qa-title" title="Checked before anyone else sees it." className="lg:mb-10" />
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Quality assurance checks</caption>
                <thead className="bg-night text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider">
                      Area
                    </th>
                    <th scope="col" className="px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider">
                      What we check
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {qaMatrix.map((r) => (
                    <tr key={r.area} className="border-t border-line">
                      <th scope="row" className="px-5 py-4 align-top font-medium text-ink">
                        <span className="inline-flex items-center gap-2">
                          <ShieldCheck aria-hidden="true" className="size-4 text-accent" />
                          {r.area}
                        </span>
                      </th>
                      <td className="px-5 py-4 text-sm text-muted">{r.checks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:col-span-5">
            <SectionHeader index="06" eyebrow="Deployment" id="deploy-title" title="Preview, review, release." className="lg:mb-10" />
            <ol className="relative space-y-4 border-l border-line-strong pl-6">
              {[
                { Icon: GitBranch, t: "Version control", d: "Every change is tracked in Git and reviewable." },
                { Icon: LayoutPanelTop, t: "Preview link", d: "Each change gets a private staging URL for your review." },
                { Icon: FileCode2, t: "Checks", d: "Type-checks, linting and a production build must pass." },
                { Icon: Rocket, t: "Production release", d: "Deployed to your domain with HTTPS and redirects." },
                { Icon: Check, t: "Rollback & handover", d: "Previous versions can be restored; access is documented." },
              ].map(({ Icon, t, d }) => (
                <li key={t} data-reveal className="relative">
                  <span className="absolute top-0.5 -left-[2.3rem] flex size-7 items-center justify-center rounded-full border border-accent/40 bg-white text-accent">
                    <Icon aria-hidden="true" className="size-3.5" />
                  </span>
                  <p className="font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-xl border border-line bg-white p-5">
              <p className="eyebrow text-accent">Maintenance</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Optional ongoing support covers updates, fixes and small improvements under a separate agreement with defined hours and response windows — not unlimited changes.</p>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="white" labelledBy="related-title">
          <SectionHeader index="07" eyebrow="Related work" id="related-title" title="Live builds where the implementation role is clear." />
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((p) => (
              <div key={p.slug} data-reveal>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </Section>
      )}

      <FaqSection items={faqsFor("web-development")} title="Web development questions." tone="canvas" />
      <FinalCta title="Have a design, or a requirement, ready to build?" cta="Discuss a Website Build" href="/contact?service=web-development" />
    </>
  );
}
