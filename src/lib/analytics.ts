/**
 * Provider-neutral analytics events (PRD §8.2).
 *
 * Events are pushed to `window.dataLayer` (used by Google Tag Manager / GA4)
 * and dispatched as a `sk:analytics` DOM event that any other provider can
 * subscribe to. Nothing is sent anywhere until the owner installs a provider.
 *
 * Never pass personal data (names, emails, message text) as properties.
 */

export type AnalyticsEvent =
  | "page_view"
  | "primary_cta_click"
  | "secondary_cta_click"
  | "service_page_view"
  | "project_card_click"
  | "case_study_view"
  | "case_study_live_link"
  | "contact_form_start"
  | "contact_form_submit"
  | "contact_form_success"
  | "contact_form_error"
  | "email_click";

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEvent, props: AnalyticsProps = {}): void {
  if (typeof window === "undefined") return;
  const payload = { event, ...props };
  window.dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent("sk:analytics", { detail: payload }));
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", payload);
  }
}

/** Build data-attributes for declarative click tracking in Server Components. */
export function trackAttrs(event: AnalyticsEvent, props: AnalyticsProps = {}): Record<string, string> {
  const attrs: Record<string, string> = { "data-track": event };
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined) attrs[`data-track-${key.replace(/_/g, "-")}`] = String(value);
  }
  return attrs;
}
