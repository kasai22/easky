import { cn } from "@/lib/utils";

const design = ["Discovery & goals", "Sitemap & journeys", "Wireframes", "Visual design", "Prototype"];
const overlap = ["Design system & tokens", "Content structure", "Responsive behaviour", "Design review during build"];
const development = ["Components & pages", "CMS & integrations", "Forms & SEO foundations", "Testing & performance", "Deployment & handover"];

/**
 * Service boundary diagram: what belongs to Web Design, what belongs to Web
 * Development, and where they overlap. Labelled columns, not shapes alone.
 */
export function ServiceBoundary({ compact = false }: { compact?: boolean }) {
  return (
    <figure aria-labelledby="boundary-caption" className="relative">
      <figcaption id="boundary-caption" className="sr-only">
        Diagram of the Web Design and Web Development service boundary and the work they share.
      </figcaption>
      <div className="grid gap-3 md:grid-cols-[1fr_0.9fr_1fr] md:gap-0">
        <Column title="Web Design" index="01" items={design} className="border-accent/30 bg-white md:rounded-r-none md:pr-10" compact={compact} />
        <div className="relative z-10 rounded-[var(--radius-card)] border-2 border-accent bg-tint p-5 md:-mx-6 md:my-6 md:p-6">
          <p className="eyebrow text-accent">Shared ground</p>
          <p className="mt-1 text-sm font-semibold text-ink">Where design meets code</p>
          <ul className="mt-4 space-y-2">
            {overlap.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-accent-deep">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Column title="Web Development" index="02" items={development} className="border-ink/15 bg-night text-white md:rounded-l-none md:pl-10" dark compact={compact} />
      </div>
    </figure>
  );
}

function Column({ title, index, items, className, dark = false, compact }: { title: string; index: string; items: string[]; className?: string; dark?: boolean; compact: boolean }) {
  return (
    <div className={cn("rounded-[var(--radius-card)] border p-5 md:p-7", className)}>
      <p className={cn("font-mono text-xs", dark ? "text-accent-2" : "text-accent")}>{index}</p>
      <p className={cn("mt-1 text-lg font-semibold", dark ? "text-white" : "text-ink")}>{title}</p>
      <ul className={cn("mt-4 space-y-2", compact && "text-sm")}>
        {items.map((item) => (
          <li key={item} className={cn("flex items-center gap-2 text-sm", dark ? "text-white/75" : "text-ink-soft")}>
            <span aria-hidden="true" className={cn("h-px w-3", dark ? "bg-accent-2" : "bg-accent")} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
