import { businessProblems } from "@/data/problems";
import { cn } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/layout/section";
import { ArrowLink, ButtonLink } from "@/components/ui/button";
import { BusinessProblemVisual } from "@/components/infographics/business-problem-map";

export function HomeProblems() {
  return (
    <Section tone="white" labelledBy="problems-title" className="overflow-hidden">
      <SectionHeader
        index="02"
        eyebrow="Problems we solve"
        id="problems-title"
        title={
          <>
            Websites rarely fail because of how they look.
            <br className="hidden md:block" /> <span className="text-muted">They fail because of what they leave unclear.</span>
          </>
        }
        intro="These are the situations businesses usually describe in a first conversation — and how we approach each one."
      />

      {/* Index of problems */}
      <nav aria-label="Problems on this page" className="mb-16 hidden lg:block">
        <ol className="grid grid-cols-6 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {businessProblems.map((p) => (
            <li key={p.id}>
              <a href={`#problem-${p.id}`} className="block h-full bg-white p-4 transition-colors hover:bg-tint">
                <span className="font-mono text-xs text-accent">{p.index}</span>
                <span className="mt-1.5 block text-sm leading-snug font-medium text-ink">{p.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-20 lg:space-y-28">
        {businessProblems.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.id} id={`problem-${p.id}`} aria-labelledby={`problem-${p.id}-title`} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div data-reveal className={cn("lg:col-span-6", flip && "lg:order-2")}>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-5xl leading-none font-medium tracking-tighter text-line-strong">{p.index}</span>
                  <h3 id={`problem-${p.id}-title`} className="text-h3 font-semibold text-ink">
                    {p.title}
                  </h3>
                </div>
                <dl className="mt-8 space-y-6">
                  <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr]">
                    <dt className="eyebrow pt-1 text-muted">The problem</dt>
                    <dd className="text-[1.05rem] leading-relaxed text-ink">{p.problem}</dd>
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr]">
                    <dt className="eyebrow pt-1 text-danger/80">Business impact</dt>
                    <dd className="leading-relaxed text-muted">{p.impact}</dd>
                  </div>
                  <div className="grid gap-1.5 rounded-xl bg-tint/70 p-4 sm:grid-cols-[7.5rem_1fr] sm:p-5">
                    <dt className="eyebrow pt-1 text-accent">Our solution</dt>
                    <dd className="leading-relaxed text-ink">{p.solution}</dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ArrowLink href={p.service.href}>Explore {p.service.label}</ArrowLink>
                  {i === businessProblems.length - 1 && (
                    <ButtonLink href="/contact" variant="secondary" track={{ event: "primary_cta_click", props: { placement: "problems", cta_label: "Discuss your project" } }}>
                      Discuss your project
                    </ButtonLink>
                  )}
                </div>
              </div>
              <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className={cn("lg:col-span-6", flip && "lg:order-1")}>
                <BusinessProblemVisual visual={p.visual} title={p.title} />
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
