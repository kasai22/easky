import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/config/site";
import { cn } from "@/lib/utils";
import { JsonLd } from "./json-ld";

export interface Crumb {
  label: string;
  href: string;
}

export function Breadcrumbs({ items, tone = "light", className }: { items: Crumb[]; tone?: "light" | "dark"; className?: string }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("mb-8", className)}>
        <ol className={cn("flex flex-wrap items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.1em]", tone === "light" ? "text-muted" : "text-muted-dark")}>
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={tone === "light" ? "text-ink" : "text-white"}>
                    {item.label}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className="transition-colors hover:text-accent">
                      {item.label}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.label,
            item: absoluteUrl(item.href),
          })),
        }}
      />
    </>
  );
}
