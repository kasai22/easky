import "server-only";

import { siteConfig } from "@/config/site";
import { brandColors } from "@/config/brand";
import { escapeHtml } from "@/lib/utils";
import {
  budgetOptions,
  contactMethodOptions,
  labelFor,
  serviceOptions,
  sourceOptions,
  timelineOptions,
  type Enquiry,
} from "@/lib/validations";

/**
 * Email delivery abstraction.
 *
 * Providers are selected with EMAIL_PROVIDER. Only "resend" is implemented
 * (via its REST API, so no SDK dependency). Without a configured provider,
 * development logs enquiries to the server console; production refuses to
 * accept them so the site never confirms an enquiry it did not deliver.
 */

export type DeliveryResult = { ok: true; provider: string } | { ok: false; reason: "not-configured" | "provider-error" };

interface EmailMessage {
  to: string[];
  from: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

interface EmailProvider {
  name: string;
  send(message: EmailMessage): Promise<void>;
}

function resendProvider(apiKey: string): EmailProvider {
  return {
    name: "resend",
    async send(message) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: message.from,
          to: message.to,
          reply_to: message.replyTo,
          subject: message.subject,
          html: message.html,
          text: message.text,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        throw new Error(`Resend responded ${response.status}: ${detail.slice(0, 300)}`);
      }
    },
  };
}

function getProvider(): EmailProvider | null {
  const provider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();
  if (provider === "resend" && process.env.RESEND_API_KEY) {
    return resendProvider(process.env.RESEND_API_KEY);
  }
  return null;
}

function enquiryRows(enquiry: Enquiry): Array<[string, string]> {
  const rows: Array<[string, string | undefined]> = [
    ["Name", enquiry.fullName],
    ["Company", enquiry.company],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Website", enquiry.website],
    ["Service", labelFor(serviceOptions, enquiry.service)],
    ["Budget", labelFor(budgetOptions, enquiry.budget)],
    ["Timeline", labelFor(timelineOptions, enquiry.timeline)],
    ["Preferred contact", labelFor(contactMethodOptions, enquiry.contactMethod)],
    ["Heard about us", labelFor(sourceOptions, enquiry.source)],
  ];
  return rows.filter((row): row is [string, string] => Boolean(row[1]));
}

function renderNotification(enquiry: Enquiry): { html: string; text: string } {
  const rows = enquiryRows(enquiry);
  const html = `
    <div style="font-family:Arial,sans-serif;color:${brandColors.navy};max-width:640px">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:${brandColors.slateText};vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Project description</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(enquiry.description)}</p>
    </div>`;
  const text = `New project enquiry\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject description:\n${enquiry.description}`;
  return { html, text };
}

function renderAcknowledgement(enquiry: Enquiry): { html: string; text: string } {
  const firstName = enquiry.fullName.split(/\s+/)[0] ?? enquiry.fullName;
  const window = siteConfig.responseWindow ? ` We aim to reply ${siteConfig.responseWindow}.` : "";
  const text = `Hi ${firstName},\n\nThank you for contacting ${siteConfig.name}. We have received your project enquiry and will review it carefully.${window}\n\nIf you need to add anything, simply reply to this email.\n\n${siteConfig.name} — ${siteConfig.descriptor}`;
  const html = `<div style="font-family:Arial,sans-serif;color:${brandColors.navy};line-height:1.6;max-width:560px">${text
    .split("\n\n")
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br/>")}</p>`)
    .join("")}</div>`;
  return { html, text };
}

export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryResult> {
  const provider = getProvider();
  const to = process.env.CONTACT_EMAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const from = process.env.CONTACT_EMAIL_FROM?.trim();

  if (!provider || to.length === 0 || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email provider not configured — logging enquiry (development only):\n", renderNotification(enquiry).text);
      return { ok: true, provider: "console" };
    }
    console.error("[enquiry] Rejected: email delivery is not configured (EMAIL_PROVIDER, RESEND_API_KEY, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM).");
    return { ok: false, reason: "not-configured" };
  }

  try {
    const notification = renderNotification(enquiry);
    await provider.send({
      to,
      from,
      replyTo: enquiry.email,
      subject: `New enquiry: ${labelFor(serviceOptions, enquiry.service)} — ${enquiry.fullName}`,
      ...notification,
    });
  } catch (error) {
    console.error("[enquiry] Delivery failed:", error);
    return { ok: false, reason: "provider-error" };
  }

  // The acknowledgement is best-effort: the enquiry has already been delivered.
  if (process.env.CONTACT_SEND_ACKNOWLEDGEMENT === "true") {
    try {
      await provider.send({
        to: [enquiry.email],
        from,
        subject: `We received your enquiry — ${siteConfig.name}`,
        ...renderAcknowledgement(enquiry),
      });
    } catch (error) {
      console.warn("[enquiry] Acknowledgement email failed:", error);
    }
  }

  return { ok: true, provider: provider.name };
}
