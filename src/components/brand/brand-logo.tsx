import Image from "next/image";
import { brandAssets } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

/** Rendered height per size. The largest height in each set sizes the image request. */
const sizes: Record<LogoSize, { className: string; height: number }> = {
  sm: { className: "h-8", height: 32 },
  md: { className: "h-8 sm:h-10", height: 40 },
  lg: { className: "h-12 sm:h-14", height: 56 },
};

const { src, width: intrinsicWidth, height: intrinsicHeight } = brandAssets.logo;

/**
 * The eaSKy Technology Studio logo.
 *
 * - `variant="primary"`: the complete supplied logo (wordmark + tagline). It is
 *   the only approved variant; add others here once they are approved.
 * - Aspect ratio is always preserved (`object-contain`, width follows height).
 * - `surface="dark"` places the logo on a white clear-space field, because its
 *   navy lettering is not legible directly on dark backgrounds.
 */
export function BrandLogo({
  variant = "primary",
  size = "md",
  surface = "light",
  preload = false,
  alt = siteConfig.name,
  className,
}: {
  variant?: "primary";
  size?: LogoSize;
  surface?: "light" | "dark";
  /** Preload when the logo is above the fold on first paint (e.g. the header). */
  preload?: boolean;
  alt?: string;
  className?: string;
}) {
  const { className: heightClass, height } = sizes[size];
  const width = Math.round((height * intrinsicWidth) / intrinsicHeight);

  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      preload={preload}
      data-variant={variant}
      className={cn("block w-auto max-w-full object-contain", heightClass, surface === "light" && className)}
    />
  );

  if (surface === "dark") {
    return <span className={cn("inline-flex rounded-[6px] bg-white px-3 py-2", className)}>{image}</span>;
  }
  return image;
}
