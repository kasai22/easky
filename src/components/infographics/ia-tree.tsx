import type { ProjectIANode } from "@/types/project";

/** Information architecture diagram rendered as a semantic nested list. */
export function IATree({ root, nodes }: { root: string; nodes: ProjectIANode[] }) {
  return (
    <figure aria-label={`Information architecture for ${root}`} className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
      <div className="flex justify-center">
        <span className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white">{root}</span>
      </div>
      <div aria-hidden="true" className="mx-auto h-6 w-px bg-line-strong" />
      <ul className="relative grid gap-3 border-t border-line-strong pt-6 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {nodes.map((node, i) => (
          <li key={node.label} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }} className="relative">
            <span aria-hidden="true" className="absolute -top-6 left-6 hidden h-6 w-px bg-line-strong lg:block" />
            <div className="rounded-lg border border-accent/30 bg-tint/60 px-3.5 py-2.5">
              <span className="font-mono text-[0.62rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="ml-2 text-sm font-semibold text-ink">{node.label}</span>
            </div>
            {node.children && (
              <ul className="mt-2 ml-4 space-y-1.5 border-l border-dashed border-line-strong pl-3">
                {node.children.map((child) => (
                  <li key={child} className="text-[0.82rem] leading-snug text-muted">
                    {child}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </figure>
  );
}
