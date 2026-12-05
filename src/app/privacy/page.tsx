import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "How eaSKy Technology Studio collects, uses and protects information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const contactRoute = siteConfig.email ? (
    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
  ) : (
    <Link href="/contact">the contact form</Link>
  );

  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="4 December 2026"
      notice={
        <>
          <strong>Review required before launch.</strong> This policy describes how this website is built to handle information. It should be reviewed by the business owner, and by a qualified adviser
          where appropriate, before the site goes live.
        </>
      }
    >
      <p>
        This policy explains what information {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through this website, why we collect it and how it is handled. It applies only to this
        website and the enquiries submitted through it.
      </p>

      <h2>Information you submit</h2>
      <p>When you send a project enquiry, we collect the information you enter in the form:</p>
      <ul>
        <li>Your name and work email address</li>
        <li>Optional details: company name, phone number and current website</li>
        <li>Your project details: the service you need, budget range, timeline, project description, preferred contact method and how you heard about us</li>
        <li>Your confirmation that you agree to be contacted about the enquiry</li>
      </ul>
      <p>Please do not include passwords, payment details or other sensitive personal information in the form.</p>

      <h2>How we use it</h2>
      <p>We use enquiry information only to:</p>
      <ul>
        <li>Review and respond to your enquiry by your preferred contact method</li>
        <li>Discuss, scope and propose a website project</li>
        <li>Keep a record of our correspondence with you</li>
      </ul>
      <p>We do not sell enquiry information, and we do not add you to a mailing list without separate permission.</p>

      <h2>How enquiries are delivered</h2>
      <p>
        When you submit the form, your enquiry is validated on our server and forwarded to our business inbox through a transactional email service. That service processes the message only to deliver
        it. If you request it, an acknowledgement email may be sent to the address you provided.
      </p>

      <h2>Technical information</h2>
      <ul>
        <li>
          <strong>Spam and abuse protection.</strong> To limit automated submissions, your IP address is used briefly to count requests. It is held in memory, not written to a database.
        </li>
        <li>
          <strong>Hosting logs.</strong> Our hosting provider may record standard technical logs, such as IP address, browser type and the pages requested, to operate and secure the service.
        </li>
        <li>
          <strong>Analytics.</strong> The website records anonymous interaction events, such as which page was viewed or which button was used, so we can improve it. These events never include the
          contents of your enquiry, your name, email or phone number. If an analytics provider is connected, this policy will name it.
        </li>
        <li>
          <strong>Cookies.</strong> This website does not set its own advertising or tracking cookies. If that changes, this policy will be updated and consent requested where required.
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry correspondence for as long as needed to respond to you and, if we work together, for the duration of the project and any legal or accounting requirements that follow. You may
        ask us to delete an enquiry that did not lead to a project.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask to access, correct or delete the personal information you sent us, or withdraw your consent to be contacted. Contact us through {contactRoute} and we will respond within a reasonable
        time.
      </p>

      <h2>Links to other websites</h2>
      <p>Case studies may link to live websites that we do not operate. Their own privacy policies apply when you visit them.</p>

      <h2>Changes to this policy</h2>
      <p>We will update this page when the way the website handles information changes. The date at the top shows the latest revision.</p>
    </LegalPage>
  );
}
