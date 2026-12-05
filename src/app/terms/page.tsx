import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use & Copyright",
  description: "Terms for using the eaSKy Technology Studio website and how portfolio content and third-party work are attributed.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use & Copyright"
      path="/terms"
      updated="4 December 2026"
      notice={
        <>
          <strong>Review required before launch.</strong> These are website terms of use only. Terms for client projects are set out separately in each written proposal or agreement.
        </>
      }
    >
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>Information on this website</h2>
      <p>
        The content on this website describes our services and past work for general information. It is not an offer or a binding quote. Scope, schedule and pricing for any project are confirmed only
        in a written proposal.
      </p>
      <p>
        We do not guarantee search rankings, traffic or business results. Where a case study reports an outcome, its source is stated next to it.
      </p>

      <h2>Portfolio and attribution</h2>
      <p>
        Every project in our portfolio states how it relates to {siteConfig.name}. Work completed as an employee or team member of another organisation is labelled as a professional contribution, with
        the role stated. Ownership of that work remains with the organisation concerned. Names and marks of third parties are used only to identify the projects they relate to and do not imply
        endorsement.
      </p>

      <h2>Copyright</h2>
      <p>
        Unless stated otherwise, the text, design, diagrams and code of this website are owned by {siteConfig.name}. You may share links to any page. You may not copy or republish substantial parts of
        the content without permission.
      </p>

      <h2>External links</h2>
      <p>This website links to live client and project websites that we do not control. We are not responsible for their content or availability.</p>

      <h2>Availability</h2>
      <p>We aim to keep this website accurate and available but cannot guarantee that it will be uninterrupted or error-free.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through{" "}
        {siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <Link href="/contact">the contact form</Link>}.
      </p>
    </LegalPage>
  );
}
