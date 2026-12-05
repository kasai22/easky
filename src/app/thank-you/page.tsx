import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  title: "Thank You — Enquiry Received",
  description: "Your project enquiry has been received by eaSKy Technology Studio.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-canvas pt-32 pb-24">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_65%)]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-tint">
            <CircleCheck aria-hidden="true" className="size-7 text-accent" />
          </span>
          <h1 className="mt-8 text-h1 font-semibold text-ink">Thank you. Your enquiry has been received.</h1>
          <p className="mt-6 text-lead text-muted">
            We&apos;ll review your requirements and reply by your preferred contact method
            {siteConfig.responseWindow ? `, usually within ${siteConfig.responseWindow}` : ""}. If anything is unclear, we&apos;ll ask before suggesting an approach.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/work">See selected work</ButtonLink>
            <ButtonLink href="/process" variant="secondary" arrow={false}>
              How the process works
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
