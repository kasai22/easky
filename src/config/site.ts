/**
 * Central business identity and configuration.
 *
 * Everything that is specific to the business (name, URLs, contact routes,
 * social profiles) lives here. Values that are not yet confirmed by the
 * founder are read from environment variables and stay hidden until set —
 * the site never renders an invented email address, phone number or profile.
 */

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

const vercelProductionUrl = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL);
const siteUrl = (
  clean(process.env.NEXT_PUBLIC_SITE_URL) ??
  // Fallback so canonical URLs never point at localhost on Vercel if the variable is forgotten.
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteConfig = {
  /** Official brand name. */
  name: "eaSKy Technology Studio",
  /** Wordmark / short name, for tight copy and the installed-app label. */
  shortName: "eaSKy",
  /** What the studio does; paired with the name in titles and labels. */
  descriptor: "Web Design & Development",
  category: "Founder-led technology studio",
  tagline: "From business challenges to digital solutions.",
  promise: "Clear thinking. Thoughtful design. Websites built to work.",
  description:
    "eaSKy Technology Studio is a founder-led web design and development practice. We turn business requirements into clear, responsive and maintainable websites — from discovery and interface design to development and launch.",
  url: siteUrl,
  locale: "en_IN",
  market: "India-first, working remotely with clients elsewhere",

  /** Public business email. Hidden everywhere until configured. */
  email: clean(process.env.NEXT_PUBLIC_BUSINESS_EMAIL),
  /** Optional public phone / WhatsApp Business number (E.164, e.g. +9198…). */
  phone: clean(process.env.NEXT_PUBLIC_BUSINESS_PHONE),
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),

  founder: {
    name: "Sai Komal",
    title: "Founder · Product Designer & UX Engineer",
    portfolioUrl: "https://www.chsaikomal.site/",
  },

  /** Social profiles render only when a URL is supplied. */
  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    github: clean(process.env.NEXT_PUBLIC_SOCIAL_GITHUB),
    instagram: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    x: clean(process.env.NEXT_PUBLIC_SOCIAL_X),
  },

  /** Response window shown after an enquiry. Leave unset until committed. */
  responseWindow: clean(process.env.NEXT_PUBLIC_RESPONSE_WINDOW),

  /** Show draft/unpublished portfolio entries (preview environments only). */
  showDrafts: process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true",

  copyrightStartYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
