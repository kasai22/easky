import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, getVisibleProjects, relationshipLabels } from "@/lib/projects";
import { Section, SectionHeader } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ProjectCard } from "@/components/portfolio/project-card";

export function HomeWork() {
  const featured = getFeaturedProjects(3);
  const depth = getVisibleProjects().filter((p) => p.relationship === "professional-contribution").slice(0, 3);
  if (featured.length === 0) return null;
  const [lead, ...rest] = featured;

  return (
    <Section tone="canvas" labelledBy="work-title">
      <SectionHeader
        index="05"
        eyebrow="Selected work"
        id="work-title"
        align="split"
        title="Live websites and platforms, designed and built."
        intro="Every project states exactly how it relates to eaSKy Technology Studio — independent builds, client work or contributions made as part of a team."
        aside={
          <ButtonLink href="/work" variant="secondary" className="mt-6" track={{ event: "secondary_cta_click", props: { placement: "home_work", cta_label: "View All Projects" } }}>
            View All Projects
          </ButtonLink>
        }
      />

      <div className="grid gap-x-8 gap-y-16 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-7">
          <ProjectCard project={lead} size="lg" />
        </div>
        <div className="grid gap-y-16 lg:col-span-5">
          {rest.map((p, i) => (
            <div key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i + 1) * 120}ms` }}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>

      {depth.length > 0 && (
        <div data-reveal className="mt-24 rounded-[1.25rem] border border-line bg-white p-6 sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-accent">Complex products & platforms</p>
              <h3 className="mt-3 text-h3 font-semibold text-ink">Deeper UX and product design work</h3>
              <p className="mt-2 max-w-2xl text-muted">Enterprise and product case studies completed by the founder as part of in-house teams — shown for problem-solving depth, not as studio website builds.</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
            {depth.map((p) => (
              <li key={p.slug} className="bg-white">
                <Link href={`/work/${p.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-canvas">
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                    {relationshipLabels[p.relationship]} · {p.year}
                  </span>
                  <span className="mt-3 text-lg font-semibold text-ink group-hover:text-accent">{p.title}</span>
                  <span className="mt-1 text-sm text-ink-soft">{p.attribution}</span>
                  <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent">
                    Read case study
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
