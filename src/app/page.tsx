import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqsFor } from "@/data/faqs";
import { createPageMetadata } from "@/lib/metadata";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeIntro } from "@/components/sections/home-intro";
import { HomeProblems } from "@/components/sections/home-problems";
import { HomeSolutions } from "@/components/sections/home-solutions";
import { HomeBridge } from "@/components/sections/home-bridge";
import { HomeWork } from "@/components/sections/home-work";
import { HomeProcess } from "@/components/sections/home-process";
import { HomeTechnology } from "@/components/sections/home-technology";
import { HomeWhy } from "@/components/sections/home-why";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = createPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.descriptor}`,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeProblems />
      <HomeSolutions />
      <HomeBridge />
      <HomeWork />
      <HomeProcess />
      <HomeTechnology />
      <HomeWhy />
      <FaqSection items={faqsFor("home")} index="09" />
      <FinalCta />
    </>
  );
}
