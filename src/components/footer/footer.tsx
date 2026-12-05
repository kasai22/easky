import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerNav } from "@/data/navigation";
import { trackAttrs } from "@/lib/analytics";
import { Logo } from "@/components/navigation/logo";
import { buttonClasses } from "@/components/ui/button";

async function CopyrightYears() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();
  const start = siteConfig.copyrightStartYear;
  return <>{year > start ? `${start}–${year}` : start}</>;
}

const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  x: "X",
};

export function Footer() {
  const socials = (Object.keys(siteConfig.social) as Array<keyof typeof siteConfig.social>)
    .map((key) => ({ key, label: socialLabels[key], href: siteConfig.social[key] }))
    .filter((s): s is { key: keyof typeof siteConfig.social; label: string; href: string } => Boolean(s.href));

  return (
    // Light footer: the full-colour logo is designed for light surfaces.
    <footer className="relative overflow-hidden border-t border-line bg-white text-ink">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-14 border-b border-line pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size="lg" />
            <p className="mt-7 max-w-sm leading-relaxed text-muted">{siteConfig.promise} A founder-led studio turning business requirements into websites that work.</p>
            <Link href="/contact" className={buttonClasses({ variant: "primary", className: "mt-8" })} {...trackAttrs("primary_cta_click", { placement: "footer", cta_label: "Start a Project" })}>
              Start a Project
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title="Studio" links={footerNav.studio} />
            <FooterColumn title="Services" links={footerNav.services} />
            <div>
              <h2 className="eyebrow mb-5 text-muted">Contact</h2>
              <ul className="space-y-3 text-[0.95rem]">
                <li>
                  <Link href="/contact" className="text-ink-soft transition-colors hover:text-accent">
                    Project enquiry form
                  </Link>
                </li>
                {siteConfig.email && (
                  <li>
                    <a href={`mailto:${siteConfig.email}`} className="break-all text-ink-soft transition-colors hover:text-accent" {...trackAttrs("email_click", { placement: "footer" })}>
                      {siteConfig.email}
                    </a>
                  </li>
                )}
                {siteConfig.phone && (
                  <li>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-ink-soft transition-colors hover:text-accent">
                      {siteConfig.phone}
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-accent">
                      {s.label}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYears /> {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-muted">{title}</h2>
      <ul className="space-y-3 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-ink-soft transition-colors hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
