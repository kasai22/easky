import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface Stage {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  deliverables?: string[];
  meta?: string;
}

export interface ProcessStage {
  id: string;
  index: string;
  name: string;
  summary: string;
  studio: string[];
  client: string[];
  deliverables: string[];
  review: string;
  milestone: string;
  next: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Where the item is displayed. */
  locations: Array<"home" | "web-design" | "web-development" | "services" | "contact">;
}

export type ProblemVisual =
  | "before-after"
  | "journey"
  | "visibility"
  | "consolidate"
  | "performance"
  | "idea-to-production";

export interface BusinessProblem {
  id: string;
  index: string;
  title: string;
  problem: string;
  impact: string;
  solution: string;
  visual: ProblemVisual;
  service: { label: string; href: string };
}

export interface Capability {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface ServicePillar {
  slug: "web-design" | "web-development";
  index: string;
  name: string;
  headline: string;
  description: string;
  capabilities: string[];
  outcomes: string[];
  href: string;
  cta: string;
}
