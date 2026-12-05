import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { relationshipLabels } from "@/lib/projects";
import type { ProjectRelationship } from "@/types/project";

export function Tag({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "dark" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em]",
        tone === "light" && "border border-line bg-white text-muted",
        tone === "dark" && "border border-white/15 bg-white/5 text-muted-dark",
        tone === "accent" && "bg-tint text-accent-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}

const relationshipDot: Record<ProjectRelationship, string> = {
  independent: "bg-accent",
  "client-project": "bg-success",
  "founder-project": "bg-accent-2",
  "professional-contribution": "bg-amber-500",
  concept: "bg-muted",
};

/** Mandatory attribution label (FR-006): colour is paired with text. */
export function RelationshipBadge({ relationship, attribution, tone = "light", className }: { relationship: ProjectRelationship; attribution?: string; tone?: "light" | "dark"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full py-1 pr-3 pl-2 text-[0.78rem] font-medium",
        tone === "light" ? "border border-line bg-white text-ink-soft" : "border border-white/15 bg-white/5 text-white/85",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", relationshipDot[relationship])} />
      {attribution ?? relationshipLabels[relationship]}
    </span>
  );
}
