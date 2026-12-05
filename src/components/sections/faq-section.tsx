import type { FaqItem } from "@/types/content";
import { Section, SectionHeader } from "@/components/layout/section";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/layout/json-ld";
import { ArrowLink } from "@/components/ui/button";

export function FaqSection({ items, index, title = "Questions businesses ask before starting.", tone = "white" }: { items: FaqItem[]; index?: string; title?: string; tone?: "white" | "canvas" }) {
  return (
    <Section tone={tone} labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader index={index} eyebrow="Frequently asked questions" id="faq-title" title={title} className="mb-6 lg:mb-6" />
            <p data-reveal className="text-muted">
              Can&apos;t find your question?{" "}
            </p>
            <div data-reveal className="mt-2">
              <ArrowLink href="/contact">Ask us directly</ArrowLink>
            </div>
          </div>
        </div>
        <div data-reveal className="lg:col-span-8">
          <Accordion items={items} defaultOpen={items[0]?.id} />
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </Section>
  );
}
