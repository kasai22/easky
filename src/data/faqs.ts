import type { FaqItem } from "@/types/content";

export const faqs: FaqItem[] = [
  {
    id: "design-and-develop",
    question: "Do you design and develop websites?",
    answer:
      "Yes. eaSKy Technology Studio offers web design and web development as one connected engagement, or as separately scoped pieces of work. Many clients take both, so the person shaping the experience also reviews how it is built.",
    locations: ["home", "services"],
  },
  {
    id: "redesign",
    question: "Can you redesign an existing website?",
    answer:
      "Yes. A redesign starts with a review of your current site, content, analytics (if available) and technical setup, so we keep what works and fix what does not. The result may be a refresh on your existing platform or a rebuild — we will recommend one after discovery.",
    locations: ["home", "web-design"],
  },
  {
    id: "custom",
    question: "Do you build custom websites or use templates?",
    answer:
      "We build custom websites designed around your content and goals, usually with Next.js and React. If a template or an off-the-shelf CMS would serve you better and cost less, we will say so before you commit.",
    locations: ["home", "web-development"],
  },
  {
    id: "mobile",
    question: "Will the website work on mobile?",
    answer:
      "Yes. Every layout is designed for mobile, tablet and desktop, and tested at common screen widths before launch — including keyboard access and zoom.",
    locations: ["home", "web-design", "web-development"],
  },
  {
    id: "update-content",
    question: "Can I update website content myself?",
    answer:
      "If you need to edit content regularly, we can set up a content management system (a CMS lets your team update pages without changing code) and walk you through it at handover. For sites that rarely change, simpler content files keep costs and maintenance lower.",
    locations: ["home", "web-development"],
  },
  {
    id: "timeline",
    question: "How long does a website project take?",
    answer:
      "It depends on the number of pages, how ready your content is, the integrations involved and how quickly feedback comes back. After discovery you receive a proposal with a schedule and milestones; content readiness is usually the biggest factor.",
    locations: ["home", "services"],
  },
  {
    id: "cost",
    question: "How much does a website cost?",
    answer:
      "Pricing depends on scope, so we do not publish fixed packages. Share your requirements through the enquiry form — including a budget range if you have one — and you will receive an estimate with clear assumptions and exclusions.",
    locations: ["home", "services", "contact"],
  },
  {
    id: "hosting",
    question: "Do you provide hosting and deployment?",
    answer:
      "We set up the production environment and deployment workflow, typically on Vercel or an equivalent managed host. Hosting subscriptions, domains and third-party services are held in your name and paid by you unless agreed otherwise.",
    locations: ["home", "web-development"],
  },
  {
    id: "maintenance",
    question: "Do you offer maintenance?",
    answer:
      "Yes, under a separate agreement. Maintenance covers updates, fixes and small improvements with defined hours and response windows — it is not unlimited support.",
    locations: ["home", "web-development", "services"],
  },
  {
    id: "what-needed",
    question: "What do you need from me to start?",
    answer:
      "Your business goal, target audience, service details, any existing content and brand assets, a few reference sites you like or dislike, and one person who can make decisions.",
    locations: ["home", "web-design", "contact"],
  },
  {
    id: "remote",
    question: "Can we work remotely?",
    answer:
      "Yes. eaSKy Technology Studio is India-based and works remotely with clients through video calls, shared design files and a staging link for review. There is no office in each region — just a clear process and regular check-ins.",
    locations: ["home", "contact"],
  },
  {
    id: "existing-team",
    question: "Can you work with an existing development team?",
    answer:
      "Yes. We can provide design with a developer-ready handoff for your team, or implement agreed front-end work within your existing stack and repository. The working arrangement is defined during discovery.",
    locations: ["home", "web-design", "web-development"],
  },
];

export function faqsFor(location: FaqItem["locations"][number]): FaqItem[] {
  return faqs.filter((faq) => faq.locations.includes(location));
}
