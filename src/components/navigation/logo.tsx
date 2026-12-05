import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand/brand-logo";

/** The brand logo as a link home. Used by the header, mobile menu and footer. */
export function Logo({
  size = "md",
  preload = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  preload?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label={`${siteConfig.name} — home`}>
      <BrandLogo variant="primary" size={size} preload={preload} />
    </Link>
  );
}
