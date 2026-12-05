import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const routes = [
  { href: "/services", label: "Services", text: "Web design and web development" },
  { href: "/work", label: "Work", text: "Selected projects and case studies" },
  { href: "/process", label: "Process", text: "How projects run, stage by stage" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-canvas pt-32 pb-24">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm text-accent">404 · Route not found</p>
          <h1 className="mt-6 text-h1 font-semibold text-ink">This page doesn&apos;t exist, or has moved.</h1>
          <p className="mt-6 text-lead text-muted">Check the address, or continue from one of the pages below.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/contact" variant="secondary" arrow={false}>
              Start a project
            </ButtonLink>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line text-left sm:grid-cols-3">
            {routes.map((r) => (
              <li key={r.href} className="bg-white">
                <Link href={r.href} className="block h-full p-5 transition-colors hover:bg-tint/50">
                  <span className="font-semibold text-ink">{r.label}</span>
                  <span className="mt-1 block text-sm text-muted">{r.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
