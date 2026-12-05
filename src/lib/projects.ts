import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import type { Project, ProjectCategory, ProjectRelationship } from "@/types/project";

/**
 * Publishing gate (FR-020): only published projects that are not marked
 * "do-not-publish" render publicly. Drafts can be previewed by setting
 * NEXT_PUBLIC_SHOW_DRAFTS=true on a non-production environment.
 */
function isVisible(project: Project): boolean {
  if (project.permissionStatus === "do-not-publish") return false;
  return project.published || siteConfig.showDrafts;
}

export function getVisibleProjects(): Project[] {
  return projects.filter(isVisible).sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(limit = 3): Project[] {
  return getVisibleProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

export function getProject(slug: string): Project | undefined {
  return getVisibleProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const visible = getVisibleProjects().filter((p) => p.slug !== project.slug);
  const explicit = (project.related ?? [])
    .map((slug) => visible.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
  const fallback = visible.filter((p) => p.category === project.category && !explicit.includes(p));
  return [...explicit, ...fallback, ...visible.filter((p) => !explicit.includes(p) && !fallback.includes(p))].slice(0, limit);
}

export function getProjectsByService(service: Project["services"][number], limit = 3): Project[] {
  return getVisibleProjects()
    .filter((p) => p.services.includes(service))
    .slice(0, limit);
}

export const categoryLabels: Record<ProjectCategory, string> = {
  "business-websites": "Business Websites",
  "web-development": "Web Development",
  "digital-platforms": "Digital Platforms",
  "product-design": "Product Design",
  "enterprise-ux": "Enterprise UX",
};

export const relationshipLabels: Record<ProjectRelationship, string> = {
  independent: "Independent project",
  "client-project": "Client project",
  "founder-project": "Founder project",
  "professional-contribution": "Professional team contribution",
  concept: "Concept · not production work",
};

/** Whether the project demonstrates a website build (vs design-only work). */
export function isBuildProject(project: Project): boolean {
  return project.services.includes("Web Development");
}
