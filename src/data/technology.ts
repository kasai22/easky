/**
 * Technology ecosystem. Only tools the studio genuinely uses — each with the
 * reason it is in the stack, so the diagram explains rather than decorates.
 */
export interface TechItem {
  name: string;
  role: string;
}

export interface TechLayer {
  id: string;
  index: string;
  name: string;
  purpose: string;
  items: TechItem[];
}

export const techLayers: TechLayer[] = [
  {
    id: "design",
    index: "01",
    name: "Design",
    purpose: "Where structure and interface decisions are made and agreed.",
    items: [
      { name: "Figma", role: "Wireframes, UI, prototypes, components and variables" },
      { name: "Design systems", role: "Tokens and components shared with the build" },
      { name: "Responsive UI", role: "Mobile, tablet and desktop layouts designed explicitly" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    name: "Front end",
    purpose: "Turns the approved design into fast, accessible pages.",
    items: [
      { name: "Next.js", role: "Routing, server rendering, metadata and image optimisation" },
      { name: "React", role: "Reusable interface components" },
      { name: "TypeScript", role: "Typed content and components catch errors before release" },
      { name: "Tailwind CSS", role: "A token-based styling layer that keeps design consistent" },
    ],
  },
  {
    id: "integration",
    index: "03",
    name: "Content & integration",
    purpose: "Connects the website to the content and services it depends on.",
    items: [
      { name: "Headless CMS", role: "Editable content where the team needs it (e.g. Payload)" },
      { name: "REST APIs", role: "Agreed third-party and in-house services" },
      { name: "Supabase / PostgreSQL", role: "Data storage when a project genuinely needs it" },
    ],
  },
  {
    id: "delivery",
    index: "04",
    name: "Delivery practice",
    purpose: "How work is versioned, checked and shipped.",
    items: [
      { name: "Git & GitHub", role: "Version history and reviewable changes" },
      { name: "Performance checks", role: "Lighthouse and Core Web Vitals before launch" },
      { name: "Vercel", role: "Preview links for review, production deploys and rollback" },
    ],
  },
];
