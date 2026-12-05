import type { Metadata } from "next";
import { categoryLabels, getVisibleProjects, relationshipLabels } from "@/lib/projects";
import { createPageMetadata } from "@/lib/metadata";
import type { ProjectCategory, ProjectRelationship } from "@/types/project";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { RelationshipBadge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/portfolio/project-card";
import { WorkGrid } from "@/components/portfolio/work-grid";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = createPageMetadata({
  title: "Selected Work — Website Design & Development Portfolio",
  description:
    "Selected business websites, web platforms and product case studies, each labelled with its role and relationship to eaSKy Technology Studio.",
  path: "/work",
});

const relationshipNotes: Record<ProjectRelationship, string> = {
  independent: "Designed and built independently by the founder.",
  "client-project": "Delivered for a client under an independent engagement.",
  "founder-project": "The founder's own product or website.",
  "professional-contribution": "Completed as part of an employer's team; the founder's role is stated.",
  concept: "Illustrative work, not shipped production.",
};

export default function WorkPage() {
  const projects = getVisibleProjects();
  const categories = Object.keys(categoryLabels) as ProjectCategory[];
  const filters = categories.map((c) => ({ id: c, label: categoryLabels[c], count: projects.filter((p) => p.category === c).length }));
  const relationships = Array.from(new Set(projects.map((p) => p.relationship)));

  return (
    <>
      <PageHero
        eyebrow="Selected work"
        crumbs={[{ label: "Work", href: "/work" }]}
        title="Work that shows how thinking becomes a working website."
        intro="Live websites and platforms show implementation. Deeper product and enterprise case studies show problem-solving. Every project says exactly what our role was."
      />

      <Section tone="canvas" className="pt-4 sm:pt-6 lg:pt-8" labelledBy="work-list-title">
        <h2 id="work-list-title" className="sr-only">
          Projects
        </h2>
        <div className="mb-12 rounded-xl border border-line bg-white p-5">
          <p className="eyebrow text-muted">How to read the labels</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {relationships.map((r) => (
              <li key={r} className="flex flex-col gap-1.5">
                <RelationshipBadge relationship={r} attribution={relationshipLabels[r]} className="self-start" />
                <span className="text-sm text-muted">{relationshipNotes[r]}</span>
              </li>
            ))}
          </ul>
        </div>

        {projects.length > 0 ? (
          <WorkGrid
            filters={filters}
            items={projects.map((p, i) => ({ slug: p.slug, category: p.category, node: <ProjectCard project={p} priority={i < 2} headingLevel="h3" /> }))}
          />
        ) : (
          <div className="rounded-[var(--radius-card)] border border-line bg-white p-10 text-center">
            <h3 className="text-h3 font-semibold text-ink">Case studies are being prepared.</h3>
            <p className="mx-auto mt-3 max-w-lg text-muted">Detailed write-ups are being reviewed before publication. Get in touch and we&apos;ll share relevant examples directly.</p>
            <ButtonLink href="/contact" className="mt-8">
              Ask for examples
            </ButtonLink>
          </div>
        )}
      </Section>

      <FinalCta title="Want something similar for your business?" text="Tell us what you're trying to achieve and we'll point you to the most relevant examples and approach." />
    </>
  );
}
