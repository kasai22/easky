import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, CircleCheck, Quote } from "lucide-react";
import { categoryLabels, getProject, getRelatedProjects, getVisibleProjects, relationshipLabels } from "@/lib/projects";
import { createPageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { cn, hostname } from "@/lib/utils";
import type { Project } from "@/types/project";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/layout/json-ld";
import { RelationshipBadge, Tag } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { ProjectCover } from "@/components/portfolio/project-cover";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ProjectWorkflow } from "@/components/infographics/project-workflow";
import { IATree } from "@/components/infographics/ia-tree";
import { BeforeAfter } from "@/components/infographics/before-after";
import { FinalCta } from "@/components/sections/final-cta";

export async function generateStaticParams() {
  const slugs = getVisibleProjects().map((p) => ({ slug: p.slug }));
  // Cache Components requires at least one param; an unknown slug resolves to 404.
  return slugs.length > 0 ? slugs : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };
  return createPageMetadata({
    title: `${project.title} — ${project.projectType} Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
    type: "article",
    noIndex: !project.published,
  });
}

function sectionsFor(project: Project) {
  return [
    { id: "overview", label: "Overview", show: true },
    { id: "problem", label: "Problem", show: Boolean(project.problem || project.context) },
    { id: "objectives", label: "Objectives & audience", show: Boolean(project.objectives || project.audience) },
    { id: "challenges", label: "Challenges", show: Boolean(project.challenges) },
    { id: "architecture", label: "Information architecture", show: Boolean(project.informationArchitecture) },
    { id: "approach", label: "Approach", show: Boolean(project.approach || project.workflow) },
    { id: "solution", label: "Solution & features", show: Boolean(project.features || project.beforeAfter || project.solution) },
    { id: "contribution", label: "Contribution", show: true },
    { id: "outcomes", label: "Outcomes", show: Boolean(project.outcomes?.length) },
  ].filter((s) => s.show);
}

function Block({ id, index, title, children, className }: { id: string; index: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-28 border-t border-line pt-12 pb-4 first:border-t-0 first:pt-0", className)}>
      <p className="font-mono text-xs text-accent">{index}</p>
      <h2 id={`${id}-title`} className="mt-2 text-h3 font-semibold text-ink">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);
  const sections = sectionsFor(project);
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  const facts: Array<[string, string | undefined]> = [
    ["Role", project.role],
    ["Relationship", relationshipLabels[project.relationship]],
    ["Organisation", project.organisation],
    ["Year", project.year],
    ["Type", project.projectType],
    ["Services", project.services.join(", ")],
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: absoluteUrl(`/work/${project.slug}`),
          dateCreated: /^\d{4}/.test(project.year) ? project.year.slice(0, 4) : undefined,
          creator: { "@id": absoluteUrl("/#organization") },
          genre: project.projectType,
          ...(project.technologies ? { keywords: project.technologies.join(", ") } : {}),
        }}
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-canvas pt-32 pb-12 sm:pt-36 lg:pt-40">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
        <div className="container-x relative">
          <Breadcrumbs
            items={[
              { label: "Work", href: "/work" },
              { label: project.title, href: `/work/${project.slug}` },
            ]}
          />
          {!project.published && (
            <p role="note" className="mb-6 rounded-lg border border-amber-400 bg-amber-50 px-4 py-3 text-sm text-ink">
              <strong>Draft preview.</strong> This entry is unpublished and only visible because drafts are enabled in this environment.
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{categoryLabels[project.category]}</Tag>
            <Tag>{project.year}</Tag>
          </div>
          <h1 className="mt-5 max-w-4xl text-h1 font-semibold text-ink">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lead text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <RelationshipBadge relationship={project.relationship} attribution={project.attribution} />
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", className: "h-10" })}
                {...trackAttrs("case_study_live_link", { project_slug: project.slug, destination_domain: hostname(project.liveUrl) })}
              >
                Visit live site · {hostname(project.liveUrl)}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[1.25rem] bg-tint/60 p-3 sm:p-6 lg:col-span-8 lg:p-10">
              <ProjectCover project={project} priority sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
            <dl className="grid gap-px self-start overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:col-span-4">
              {facts
                .filter((f): f is [string, string] => Boolean(f[1]))
                .map(([k, v]) => (
                  <div key={k} className="bg-white px-5 py-4">
                    <dt className="eyebrow text-muted">{k}</dt>
                    <dd className="mt-1 font-medium text-ink">{v}</dd>
                  </div>
                ))}
              {project.technologies && (
                <div className="bg-white px-5 py-4">
                  <dt className="eyebrow text-muted">{project.services.includes("Web Development") ? "Technology" : "Tools"}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span key={t} className="rounded-md bg-canvas px-2 py-1 font-mono text-[0.72rem] text-ink-soft">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Case study sections" className="sticky top-28">
              <p className="eyebrow mb-4 text-muted">On this page</p>
              <ol className="space-y-1 border-l border-line">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-ink">
                      <span className="mr-2 font-mono text-[0.68rem]">{String(i + 1).padStart(2, "0")}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="space-y-12 lg:col-span-9">
            <Block id="overview" index={next()} title="Project overview">
              <p className="max-w-3xl text-lead text-ink-soft">{project.overview}</p>
              {project.teamContext && <p className="mt-5 max-w-3xl rounded-lg border-l-2 border-accent bg-canvas px-5 py-4 text-sm leading-relaxed text-muted">{project.teamContext}</p>}
            </Block>

            {(project.context || project.problem) && (
              <Block id="problem" index={next()} title="Business context & problem">
                <div className="grid gap-8 md:grid-cols-2">
                  {project.context && (
                    <div>
                      <p className="eyebrow mb-3 text-muted">Context</p>
                      <p className="leading-relaxed text-ink-soft">{project.context}</p>
                    </div>
                  )}
                  {project.problem && (
                    <div className="relative rounded-[var(--radius-card)] bg-night p-7 text-white">
                      <Quote aria-hidden="true" className="size-6 text-accent-2" />
                      <p className="eyebrow mt-4 text-accent-2">Problem statement</p>
                      <p className="mt-3 text-lg leading-relaxed">{project.problem}</p>
                    </div>
                  )}
                </div>
              </Block>
            )}

            {(project.objectives || project.audience) && (
              <Block id="objectives" index={next()} title="Objectives & target audience">
                <div className="grid gap-8 md:grid-cols-2">
                  {project.objectives && (
                    <ol className="space-y-3">
                      {project.objectives.map((o, i) => (
                        <li key={o} className="flex gap-4 rounded-lg border border-line p-4">
                          <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                          <span className="text-ink-soft">{o}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {project.audience && (
                    <ul className="space-y-3">
                      {project.audience.map((a) => (
                        <li key={a.name} className="rounded-lg bg-canvas p-4">
                          <p className="font-semibold text-ink">{a.name}</p>
                          <p className="mt-1 text-sm text-muted">{a.need}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Block>
            )}

            {project.challenges && (
              <Block id="challenges" index={next()} title="Challenges">
                <ul className="grid gap-4 md:grid-cols-3">
                  {project.challenges.map((c) => (
                    <li key={c.title} className="rounded-[var(--radius-card)] border border-line p-5">
                      <h3 className="font-semibold text-ink">{c.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {project.informationArchitecture && (
              <Block id="architecture" index={next()} title="Information architecture">
                <IATree root={project.title} nodes={project.informationArchitecture} />
              </Block>
            )}

            {(project.approach || project.workflow) && (
              <Block id="approach" index={next()} title={project.services.includes("Web Development") && !project.approach ? "How it works" : "Design & implementation approach"}>
                {project.approach && (
                  <ol className="mb-8 grid gap-4 md:grid-cols-2">
                    {project.approach.map((a, i) => (
                      <li key={a.title} className="rounded-[var(--radius-card)] border border-line bg-canvas p-5">
                        <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="mt-2 font-semibold text-ink">{a.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                      </li>
                    ))}
                  </ol>
                )}
                {project.workflow && <ProjectWorkflow title={project.workflow.title} steps={project.workflow.steps} />}
              </Block>
            )}

            {(project.features || project.beforeAfter || project.solution) && (
              <Block id="solution" index={next()} title="Solution & major features">
                {project.solution && <p className="mb-8 max-w-3xl text-lead text-ink-soft">{project.solution}</p>}
                {project.beforeAfter && (
                  <div className="mb-10">
                    <BeforeAfter {...project.beforeAfter} />
                  </div>
                )}
                {project.features && (
                  <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
                    {project.features.map((f) => (
                      <li key={f.title} className="bg-white p-5">
                        <h3 className="font-semibold text-ink">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.description}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {project.screenshots.length > 0 && (
                  <div className="mt-10 grid gap-6">
                    {project.screenshots.map((s) => (
                      <figure key={s.src}>
                        <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1024px) 70vw, 100vw" className="rounded-[var(--radius-frame)] border border-line" />
                        {s.caption && <figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
                )}
              </Block>
            )}

            <Block id="contribution" index={next()} title={project.relationship === "professional-contribution" ? "My contribution" : "Our contribution"}>
              <div className="grid gap-8 md:grid-cols-2">
                <ul className="space-y-3">
                  {project.contribution.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-ink-soft">
                      <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
                {project.deliverables && (
                  <div className="rounded-[var(--radius-card)] bg-canvas p-5">
                    <p className="eyebrow text-muted">Deliverables</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.deliverables.map((d) => (
                        <li key={d} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink-soft">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Block>

            {project.outcomes && project.outcomes.length > 0 && (
              <Block id="outcomes" index={next()} title="Outcomes">
                <ul className="grid gap-4 md:grid-cols-2">
                  {project.outcomes.map((o) => (
                    <li key={o.label} className="flex flex-col rounded-[var(--radius-card)] border border-line p-6">
                      <p className="eyebrow text-muted">{o.label}</p>
                      {o.value && <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{o.value}</p>}
                      <p className="mt-2 leading-relaxed text-ink-soft">{o.detail}</p>
                      <p className="mt-auto border-t border-line pt-3 text-xs text-muted">
                        <span className="font-medium">Source:</span> {o.source}
                      </p>
                    </li>
                  ))}
                </ul>
                {project.reflection && (
                  <blockquote className="mt-10 border-l-2 border-accent pl-6">
                    <p className="eyebrow text-accent">Reflection</p>
                    <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink">{project.reflection}</p>
                  </blockquote>
                )}
              </Block>
            )}
          </article>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-canvas py-20 lg:py-28">
          <div className="container-x">
            <p className="eyebrow text-accent">Keep exploring</p>
            <h2 id="related-title" className="mt-3 mb-12 text-h2 font-semibold text-ink">
              Related projects
            </h2>
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCta
        title={`Planning something like ${project.title}?`}
        text={`Tell us about your project. ${siteConfig.name} will help you shape the requirements into a clear design and development plan.`}
      />
    </>
  );
}
