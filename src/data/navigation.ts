import type { NavItem } from "@/types/content";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Services overview", href: "/services", description: "How design and development fit together" },
      { label: "Web Design", href: "/services/web-design", description: "Strategy, structure, interface and prototype" },
      { label: "Web Development", href: "/services/web-development", description: "Responsive, maintainable builds and launch" },
    ],
  },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  studio: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Services overview", href: "/services" },
    { label: "Web Design", href: "/services/web-design" },
    { label: "Web Development", href: "/services/web-development" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Copyright", href: "/terms" },
  ],
} satisfies Record<string, NavItem[]>;
