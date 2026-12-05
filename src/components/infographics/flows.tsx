import { deliveryBridge, designWorkflow, developmentLayers } from "@/data/services";
import { StageExplorer } from "./stage-explorer";

/** Web Design workflow: Discover → Structure → Wireframe → Design → Prototype → Handoff. */
export function DesignProcess({ tone = "light" }: { tone?: "light" | "dark" }) {
  return <StageExplorer stages={designWorkflow} label="Web design workflow" tone={tone} />;
}

/** Web Development architecture: design system → components → app → integrations → deployment. */
export function DevelopmentArchitecture({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return <StageExplorer stages={developmentLayers} label="Web development architecture layers" layout="stack" tone={tone} />;
}

/** The full design ↔ development delivery relationship, with overlapping zones. */
export function SolutionFlow({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <StageExplorer
      stages={deliveryBridge}
      label="Design and development delivery stages"
      tone={tone}
      zones={[
        { label: "Design", from: 0, to: 3, tone: "accent" },
        { label: "Development", from: 3, to: 6, tone: "accent-2" },
      ]}
    />
  );
}
