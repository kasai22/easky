import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { faqsFor } from "@/data/faqs";
import { createPageMetadata } from "@/lib/metadata";
import { trackAttrs } from "@/lib/analytics";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = createPageMetadata({
  title: "Start a Website Project — Contact",
  description:
    "Tell eaSKy Technology Studio about your business, goals and website requirements. We'll review your enquiry and suggest the right design and development approach.",
  path: "/contact",
});

const nextSteps = [
  { title: "We review your enquiry", text: "Your goals, current website and requirements are read carefully, not filtered by a bot." },
  { title: "A short discovery conversation", text: "We clarify scope, priorities, content and constraints, by your preferred contact method." },
  { title: "A written proposal", text: "You receive a recommended approach with scope, schedule and pricing to review." },
];

export default function ContactPage() {
  const whatsappDigits = siteConfig.whatsapp?.replace(/[^\d]/g, "");
  return (
    <>
      <section className="relative overflow-hidden bg-canvas pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-6 text-accent">Start a project</p>
              <h1 className="text-h1 font-semibold text-ink">Tell us what you&apos;re trying to build.</h1>
              <p className="mt-6 text-lead text-muted">
                Share your business goals, current website and requirements. We&apos;ll review your enquiry and recommend the right design and development approach.
              </p>

              <ol className="mt-12 space-y-6" aria-label="What happens next">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white font-mono text-xs text-accent">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {siteConfig.responseWindow && <p className="mt-8 text-sm text-muted">We usually respond within {siteConfig.responseWindow}.</p>}

              {(siteConfig.email || siteConfig.phone || whatsappDigits) && (
                <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-white p-6">
                  <p className="eyebrow text-muted">Prefer to reach out directly?</p>
                  <ul className="mt-4 space-y-3">
                    {siteConfig.email && (
                      <li>
                        <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 font-medium text-ink hover:text-accent" {...trackAttrs("email_click", { placement: "contact_page" })}>
                          <Mail aria-hidden="true" className="size-4 text-accent" />
                          {siteConfig.email}
                        </a>
                      </li>
                    )}
                    {siteConfig.phone && (
                      <li>
                        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 font-medium text-ink hover:text-accent">
                          <Phone aria-hidden="true" className="size-4 text-accent" />
                          {siteConfig.phone}
                        </a>
                      </li>
                    )}
                    {whatsappDigits && (
                      <li>
                        <a href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-medium text-ink hover:text-accent">
                          <MessageCircle aria-hidden="true" className="size-4 text-accent" />
                          WhatsApp
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[1.25rem] border border-line bg-white p-6 shadow-[0_24px_60px_-40px_rgb(7_26_51/0.35)] sm:p-10">
                <h2 className="sr-only">Project enquiry form</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faqsFor("contact")} title="Before you send an enquiry." tone="white" />
    </>
  );
}
