import type { ServicePillar, Stage } from "@/types/content";

export const servicePillars: ServicePillar[] = [
  {
    slug: "web-design",
    index: "01",
    name: "Web Design",
    headline: "Design that gives your business a clearer digital presence.",
    description:
      "We design digital experiences that make complex information easier to understand, improve usability and communicate your business effectively.",
    capabilities: [
      "Website strategy",
      "Requirement discovery",
      "Competitor & reference review",
      "Information architecture",
      "UX research where appropriate",
      "Wireframing",
      "User flows",
      "UI design",
      "Responsive design",
      "Interactive prototyping",
      "Design systems",
      "Developer handoff",
    ],
    outcomes: ["An approved sitemap and page plan", "Responsive interface designs", "A clickable prototype", "A component and token specification"],
    href: "/services/web-design",
    cta: "Explore Web Design",
  },
  {
    slug: "web-development",
    index: "02",
    name: "Web Development",
    headline: "A thoughtful design, brought to life with a dependable build.",
    description:
      "We develop responsive, performant and maintainable websites that transform approved designs and business requirements into functional digital experiences.",
    capabilities: [
      "Front-end development",
      "Responsive web development",
      "Interactive interfaces",
      "Component architecture",
      "CMS integration where required",
      "API integration",
      "Contact & enquiry forms",
      "Technical SEO foundations",
      "Performance optimisation",
      "Testing",
      "Deployment",
      "Technical handover",
    ],
    outcomes: ["A production website on your domain", "Reusable, documented components", "Working forms and integrations", "A handover of access and editing"],
    href: "/services/web-development",
    cta: "Explore Web Development",
  },
];

/** Design workflow (Web Design pillar). */
export const designWorkflow: Stage[] = [
  {
    id: "discover",
    index: "D1",
    label: "Discover",
    title: "Understand the business and its audience",
    description: "Goals, audiences, services, constraints and reference sites are gathered into a short discovery summary that every later decision is checked against.",
    deliverables: ["Discovery summary", "Success criteria", "Reference review"],
  },
  {
    id: "structure",
    index: "D2",
    label: "Structure",
    title: "Organise content into a clear sitemap",
    description: "Pages, their purpose and the order of information on each are mapped before any visual design, so navigation reflects how visitors actually decide.",
    deliverables: ["Sitemap", "Page hierarchy", "User journeys"],
  },
  {
    id: "wireframe",
    index: "D3",
    label: "Wireframe",
    title: "Test layouts without visual distraction",
    description: "Low-fidelity layouts for key pages settle content order, calls to action and interactions while changes are still cheap.",
    deliverables: ["Key-page wireframes", "Interaction notes"],
  },
  {
    id: "design",
    index: "D4",
    label: "Design",
    title: "Create the responsive interface",
    description: "Typography, colour, spacing and components are applied consistently across mobile, tablet and desktop layouts.",
    deliverables: ["Responsive UI", "Visual direction", "Component library"],
  },
  {
    id: "prototype",
    index: "D5",
    label: "Prototype",
    title: "Make the experience clickable",
    description: "An interactive prototype lets you review real flows — navigation, forms, states — before development starts.",
    deliverables: ["Interactive prototype", "Review notes"],
  },
  {
    id: "handoff",
    index: "D6",
    label: "Handoff",
    title: "Prepare a developer-ready specification",
    description: "Design tokens, component states and responsive rules are documented so the build matches the approved design.",
    deliverables: ["Design tokens", "Component specs", "Handoff file"],
  },
];

/** Development architecture (Web Development pillar). */
export const developmentLayers: Stage[] = [
  {
    id: "design-system",
    index: "L1",
    label: "Design system",
    title: "Tokens and rules become code",
    description: "Colours, type scale, spacing and states from the approved design are translated into a shared token layer, so every page stays consistent.",
    deliverables: ["Token layer", "Typography scale", "Theme rules"],
    meta: "Tailwind CSS · CSS variables",
  },
  {
    id: "components",
    index: "L2",
    label: "React components",
    title: "Reusable, typed building blocks",
    description: "Navigation, cards, forms, accordions and page sections are built once, typed and reused — new pages are assembled rather than rebuilt.",
    deliverables: ["Component library", "Accessible states", "Responsive behaviour"],
    meta: "React · TypeScript",
  },
  {
    id: "application",
    index: "L3",
    label: "Next.js application",
    title: "Routes, rendering and metadata",
    description: "Pages are rendered on the server or at build time for speed and search visibility, with per-page metadata, sitemap and structured data.",
    deliverables: ["Page routes", "SEO metadata", "Sitemap & robots"],
    meta: "Next.js App Router",
  },
  {
    id: "integrations",
    index: "L4",
    label: "Integrations",
    title: "Content, forms and third-party services",
    description: "Enquiry forms, email delivery, a CMS where editing is needed, analytics and agreed APIs are connected and validated on the server.",
    deliverables: ["Form handling", "CMS / content model", "API connections"],
    meta: "Server routes · CMS · APIs",
  },
  {
    id: "deployment",
    index: "L5",
    label: "Production deployment",
    title: "Tested, deployed and handed over",
    description: "Responsive, accessibility and performance checks run on a staging link; the site is then deployed to your domain with rollback and a documented handover.",
    deliverables: ["Staging review", "Production launch", "Handover notes"],
    meta: "Vercel or equivalent",
  },
];

/** End-to-end delivery relationship (homepage bridge infographic). */
export const deliveryBridge: Stage[] = [
  {
    id: "requirements",
    index: "01",
    label: "Business requirements",
    title: "Start from what the business needs",
    description: "Goals, audiences, services and constraints are written down and agreed. This is the brief every later decision is tested against.",
    deliverables: ["Project brief", "Scope", "Success criteria"],
    meta: "Design",
  },
  {
    id: "ux-strategy",
    index: "02",
    label: "UX strategy",
    title: "Decide how visitors will move through the site",
    description: "Sitemaps, page priorities and user journeys turn the brief into a structure that supports decisions and enquiries.",
    deliverables: ["Sitemap", "User journeys", "Content hierarchy"],
    meta: "Design",
  },
  {
    id: "ui-design",
    index: "03",
    label: "UI design",
    title: "Give the structure a clear, credible interface",
    description: "Wireframes become responsive layouts with typography, colour and interaction states that reflect the brand.",
    deliverables: ["Wireframes", "Responsive UI", "Prototype"],
    meta: "Design",
  },
  {
    id: "design-system",
    index: "04",
    label: "Design system",
    title: "The shared language between design and code",
    description: "Tokens and components are specified once and used on both sides — this is where design and development meet, and why one connected team matters.",
    deliverables: ["Tokens", "Component specs"],
    meta: "Design + Development",
  },
  {
    id: "frontend",
    index: "05",
    label: "Front-end implementation",
    title: "Build exactly what was approved",
    description: "Components, pages, CMS and integrations are implemented with the same person reviewing design intent as the code is written.",
    deliverables: ["Components", "Pages", "Integrations"],
    meta: "Development",
  },
  {
    id: "testing",
    index: "06",
    label: "Testing",
    title: "Check it on real devices and conditions",
    description: "Responsive layouts, keyboard access, forms, performance and metadata are checked on a staging link before launch.",
    deliverables: ["QA checklist", "Fixes", "Staging sign-off"],
    meta: "Development",
  },
  {
    id: "deployment",
    index: "07",
    label: "Deployment",
    title: "Launch and hand over",
    description: "The website goes live on your domain with redirects, sitemap and analytics in place, followed by a structured handover.",
    deliverables: ["Production site", "Handover", "Support options"],
    meta: "Development",
  },
];

export const engagementModels = [
  {
    name: "Fixed-scope website project",
    when: "Pages, deliverables, integrations and acceptance criteria can be defined up front.",
    structure: "A single proposal with assumptions, exclusions, milestones and change control.",
  },
  {
    name: "Discovery + design phase",
    when: "The brief is still unclear or several stakeholders need to align before a build is estimated.",
    structure: "A paid discovery and design phase, followed by a separate build estimate.",
  },
  {
    name: "Design + development delivery",
    when: "You want one accountable partner from the first brief through to launch.",
    structure: "A milestone-based project fee across design, build and launch.",
  },
  {
    name: "Ongoing improvement",
    when: "A live website needs planned changes, fixes or small features after launch.",
    structure: "A monthly or block-of-hours agreement with defined response windows.",
  },
];

export const projectTypes = [
  { name: "Company & corporate websites", detail: "Explain capability, credibility and process." },
  { name: "Service business websites", detail: "Clear service pages that lead to calls and enquiries." },
  { name: "Landing pages", detail: "Focused pages for a launch, campaign or single offer." },
  { name: "Portfolio & case-study sites", detail: "Long-form, evidence-led storytelling." },
  { name: "Product marketing websites", detail: "Present a product, its features and its audience." },
  { name: "Custom web interfaces", detail: "Selected front-end work beyond a standard website." },
];

export const outOfScope = [
  "Mobile app development",
  "Social media management & paid advertising",
  "SEO retainers or ranking guarantees",
  "Logo and full brand identity programmes",
  "Managed IT support",
];
