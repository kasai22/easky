import { siteConfig } from "@/config/site";

/**
 * The brand name as text. The "eaSKy" wordmark keeps its casing even inside
 * uppercase styles (eyebrows, labels), so it reads like the logo:
 * "eaSKy TECHNOLOGY STUDIO".
 */
export function BrandName({ full = false }: { full?: boolean }) {
  const rest = siteConfig.name.slice(siteConfig.shortName.length);
  return (
    <>
      <span className="normal-case">{siteConfig.shortName}</span>
      {full && rest}
    </>
  );
}
