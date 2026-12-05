/**
 * Portfolio content model (PRD §6.5).
 *
 * Attribution is mandatory: every project states how it relates to
 * eaSKy Technology Studio so that team or employer work is never presented as an
 * independent studio engagement.
 */

export type ProjectRelationship =
  | "independent" // Designed and built independently by the founder
  | "client-project" // Delivered for a client under an independent engagement
  | "founder-project" // The founder's own product / site
  | "professional-contribution" // Completed as part of an employer / team
  | "concept"; // Illustrative, not production work

export type ProjectCategory =
  | "business-websites"
  | "web-development"
  | "digital-platforms"
  | "product-design"
  | "enterprise-ux";

export type PermissionStatus = "approved" | "needs-approval" | "do-not-publish";

/** How far the published facts have been checked. */
export type VerificationStatus =
  | "verified" // Confirmed by the founder for launch
  | "portfolio-sourced" // Taken from the founder's public portfolio; review before launch
  | "pending"; // Facts unconfirmed — never publish as fact

export type CoverLayout =
  | "advisory"
  | "commerce"
  | "marketplace"
  | "logistics"
  | "dashboard"
  | "portal"
  | "ai-chat"
  | "portfolio"
  | "talent";

export interface ProjectOutcome {
  label: string;
  value?: string;
  detail: string;
  /** Where the statement comes from and how it was measured, if known. */
  source: string;
  kind: "metric" | "qualitative" | "delivery-status" | "specification";
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectFlowStep {
  label: string;
  detail: string;
}

export interface ProjectIANode {
  label: string;
  children?: string[];
}

export interface ProjectBeforeAfter {
  before: string[];
  after: string[];
  beforeLabel?: string;
  afterLabel?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  /** 140–220 characters: the work and the client / user benefit. */
  summary: string;
  category: ProjectCategory;
  projectType: string;
  relationship: ProjectRelationship;
  /** Visible attribution line, e.g. "Delivered at ONDL · Product Owner & UX Designer". */
  attribution: string;
  role: string;
  organisation?: string;
  year: string;
  services: Array<"Web Design" | "Web Development" | "UX Research" | "Product Design">;
  technologies?: string[];
  liveUrl?: string;

  /* Narrative */
  overview: string;
  context?: string;
  problem?: string;
  objectives?: string[];
  audience?: Array<{ name: string; need: string }>;
  challenges?: ProjectFeature[];
  solution?: string;
  informationArchitecture?: ProjectIANode[];
  approach?: ProjectFeature[];
  workflow?: { title: string; steps: ProjectFlowStep[] };
  beforeAfter?: ProjectBeforeAfter;
  features?: ProjectFeature[];
  contribution: string[];
  teamContext?: string;
  outcomes?: ProjectOutcome[];
  reflection?: string;
  deliverables?: string[];

  /* Media */
  cover: { layout: CoverLayout; headline: string; nav: string[] };
  screenshots: ProjectImage[];

  /* Publishing controls */
  featured: boolean;
  published: boolean;
  permissionStatus: PermissionStatus;
  verification: VerificationStatus;
  /** Internal notes for the founder; never rendered publicly. */
  editorialNotes?: string[];
  related?: string[];
  order: number;
}
