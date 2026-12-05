import { cn } from "@/lib/utils";
import type { TechLayer } from "@/data/technology";

/**
 * Layered stack diagram: each layer explains its purpose and why each
 * tool is in it — the opposite of a decorative logo wall.
 */
export function TechnologyStack({ layers }: { layers: TechLayer[] }) {
  return (
    <figure aria-labelledby="tech-stack-caption">
      <figcaption id="tech-stack-caption" className="sr-only">
        Technology stack diagram from design to delivery, with the role of each tool.
      </figcaption>
      <ol className="relative space-y-3">
        {layers.map((layer, i) => (
          <li
            key={layer.id}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 100}ms`, marginInline: `${i * 1.5}%` }}
            className="group relative grid gap-5 rounded-[var(--radius-card)] border border-white/10 bg-night-2 p-5 transition-colors hover:border-accent-2/40 sm:p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-accent/25 px-1.5 py-0.5 font-mono text-[0.68rem] text-accent-2">L{layer.index}</span>
                <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-dark">{layer.purpose}</p>
            </div>
            <ul className={cn("grid gap-2 sm:grid-cols-2 lg:col-span-8", layer.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
              {layer.items.map((item) => (
                <li key={item.name} className="rounded-lg border border-white/8 bg-white/[0.03] px-3.5 py-3">
                  <span className="block text-[0.95rem] font-medium text-white">{item.name}</span>
                  <span className="mt-1 block text-[0.8rem] leading-snug text-muted-dark">{item.role}</span>
                </li>
              ))}
            </ul>
            {i < layers.length - 1 && (
              <span aria-hidden="true" className="absolute -bottom-3 left-10 z-10 h-3 w-px bg-gradient-to-b from-accent-2 to-transparent" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
