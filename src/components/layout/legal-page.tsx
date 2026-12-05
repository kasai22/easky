import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";

/** Shared shell for long-form legal pages. */
export function LegalPage({ title, path, updated, notice, children }: { title: string; path: string; updated: string; notice?: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-white pt-32 pb-24 sm:pt-36 lg:pt-40">
      <div className="container-x">
        <Breadcrumbs items={[{ label: title, href: path }]} />
        <div className="mx-auto max-w-3xl">
          <h1 className="text-h1 font-semibold text-ink">{title}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">Last updated · {updated}</p>
          {notice && (
            <div role="note" className="mt-8 rounded-lg border border-amber-400 bg-amber-50 px-5 py-4 text-sm leading-relaxed text-ink">
              {notice}
            </div>
          )}
          <div className="prose-sk mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
