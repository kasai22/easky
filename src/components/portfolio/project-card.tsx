import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categoryLabels } from "@/lib/projects";
import { trackAttrs } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import { RelationshipBadge, Tag } from "@/components/ui/badge";
import { ProjectCover } from "./project-cover";

export function ProjectCard({ project, size = "md", priority = false, headingLevel = "h3" }: { project: Project; size?: "lg" | "md"; priority?: boolean; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const draft = !project.published;
  return (
    <article className="group relative flex h-full flex-col">
      <Link
        href={`/work/${project.slug}`}
        className="block rounded-[var(--radius-card)] focus-visible:outline-offset-4"
        aria-label={`${project.title} — read the case study`}
        {...trackAttrs("project_card_click", { project_slug: project.slug, project_type: project.category, relationship: project.relationship })}
      >
        <div className={cn("relative rounded-[var(--radius-card)] bg-tint/50 p-3 transition-colors duration-500 group-hover:bg-tint sm:p-5", size === "lg" && "sm:p-8")}>
          <ProjectCover project={project} priority={priority} sizes={size === "lg" ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} />
          {draft && <span className="absolute top-5 left-5 rounded-sm bg-amber-400 px-2 py-0.5 font-mono text-[0.62rem] font-semibold uppercase text-ink">Draft — not public</span>}
        </div>
      </Link>
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Tag>{categoryLabels[project.category]}</Tag>
          <Tag>{project.year}</Tag>
        </div>
        <Heading className={cn("mt-3 font-semibold tracking-tight text-ink", size === "lg" ? "text-2xl sm:text-3xl" : "text-xl")}>
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </Heading>
        <p className={cn("mt-2 leading-relaxed text-muted", size === "lg" ? "text-lead max-w-2xl" : "text-[0.95rem]")}>{project.summary}</p>
        <div className="mt-4">
          <RelationshipBadge relationship={project.relationship} attribution={project.attribution} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 text-sm">
          <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent">
            Case study
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
              {...trackAttrs("case_study_live_link", { project_slug: project.slug, placement: "card" })}
            >
              Visit live site
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
