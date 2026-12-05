import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { absoluteUrl, siteConfig } from "@/config/site";
import { brandAssets, brandColors } from "@/config/brand";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/footer/footer";
import { SiteEffects } from "@/components/animations/site-effects";
import { JsonLd } from "@/components/layout/json-ld";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.descriptor}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [siteConfig.shortName, siteConfig.name, "web design studio", "web development studio", "website design India", "Next.js website development", "business website design", "founder-led digital studio"],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.descriptor}`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: siteConfig.shortName, statusBarStyle: "default" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: brandColors.background },
    { media: "(prefers-color-scheme: dark)", color: brandColors.navy },
  ],
};

/** Truthful organisation data only: no address, ratings or reviews. */
const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": absoluteUrl("/#organization"),
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl(brandAssets.logo.src),
    width: brandAssets.logo.width,
    height: brandAssets.logo.height,
  },
  image: absoluteUrl(brandAssets.logo.src),
  slogan: siteConfig.tagline,
  areaServed: [{ "@type": "Country", name: "India" }],
  knowsAbout: ["Web design", "Web development", "Information architecture", "Responsive design", "Next.js"],
  founder: { "@type": "Person", name: siteConfig.founder.name, url: siteConfig.founder.portfolioUrl },
  ...(siteConfig.email ? { email: siteConfig.email } : {}),
  ...(Object.values(siteConfig.social).some(Boolean) ? { sameAs: Object.values(siteConfig.social).filter(Boolean) } : {}),
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Design", url: absoluteUrl("/services/web-design") } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development", url: absoluteUrl("/services/web-development") } },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  publisher: { "@id": absoluteUrl("/#organization") },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll-reveal styles only apply when they can resolve. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main id="main" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SiteEffects />
        <JsonLd data={[organisationJsonLd, websiteJsonLd]} />
      </body>
    </html>
  );
}
