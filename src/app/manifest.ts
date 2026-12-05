import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { brandColors } from "@/config/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: brandColors.background,
    theme_color: brandColors.background,
    icons: [
      { src: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { src: "/branding/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/branding/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/branding/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
