import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { trackAttrs } from "@/lib/analytics";

/** High-contrast closing CTA with an abstract convergence diagram. */
export function FinalCta({
  title = "Have a business challenge? Let's build the digital solution.",
  text = "Tell us what you are trying to achieve. We'll help translate your requirements into a structured design and development approach.",
  cta = "Start a Project",
  href = "/contact",
  eyebrow = "Start a conversation",
}: {
  title?: ReactNode;
  text?: string;
  cta?: string;
  href?: string;
  eyebrow?: string;
}) {
  return (
    <section aria-labelledby="final-cta-title" className="bg-canvas px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark relative overflow-hidden rounded-[1.5rem] bg-accent text-white">
        <div aria-hidden="true" className="grid-lines-dark pointer-events-none absolute inset-0 opacity-60" />
        <ConvergenceDiagram />
        <div className="container-x relative grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-8">
            <p className="eyebrow text-white">{eyebrow}</p>
            <h2 id="final-cta-title" className="mt-6 text-h1 font-semibold">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-lead text-white">{text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={href} variant="light" size="lg" track={{ event: "primary_cta_click", props: { placement: "final_cta", cta_label: cta } }}>
                {cta}
              </ButtonLink>
              {siteConfig.email && (
                <a href={`mailto:${siteConfig.email}`} className="text-white underline underline-offset-4 hover:decoration-2" {...trackAttrs("email_click", { placement: "final_cta" })}>
                  or email {siteConfig.email}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConvergenceDiagram() {
  const sources = [10, 26, 42, 58, 74, 90];
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMid slice" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 opacity-90 lg:block">
      {sources.map((y, i) => (
        <g key={y}>
          <path d={`M40 ${y * 3} C 180 ${y * 3}, 200 150, 320 150`} fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="1" />
          <path d={`M40 ${y * 3} C 180 ${y * 3}, 200 150, 320 150`} fill="none" stroke="white" strokeWidth="1.25" className="flow-line" style={{ animationDelay: `${i * 0.3}s` }} />
          <circle cx="40" cy={y * 3} r="4" fill="rgb(255 255 255 / 0.9)" />
        </g>
      ))}
      <circle cx="320" cy="150" r="34" fill="rgb(255 255 255 / 0.12)" />
      <circle cx="320" cy="150" r="20" fill="white" />
      <path d="M312 150 h14 m-5 -5 l5 5 -5 5" stroke="#155eef" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
