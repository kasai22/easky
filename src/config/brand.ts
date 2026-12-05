/**
 * eaSKy Technology Studio — brand assets and colour system.
 *
 * The supplied transparent logo is the single source of truth. It is used
 * as-is: never redrawn, recoloured, stretched or cropped. The navy lettering
 * is designed for light surfaces, so the full logo is always placed on a
 * light field (see `BrandLogo`).
 *
 * Colour values are mirrored in `src/app/globals.css` (@theme tokens) for
 * Tailwind; this module serves places that cannot read CSS variables
 * (metadata, the web manifest, generated Open Graph images, emails).
 */

export const brandColors = {
  /** Primary Navy — foundation: text, dark sections. */
  navy: "#071A33",
  /** Brand Blue — CTAs, links, interactive states, key accents. */
  blue: "#155EEF",
  /** Secondary Blue — hover / pressed states of Brand Blue. */
  blueSecondary: "#315DB5",
  /** Slate Grey — the logo's tagline colour; decorative rules and large text. */
  slate: "#687587",
  /** Slate for small secondary text (AA on the light background). */
  slateText: "#5F6C7E",
  white: "#FFFFFF",
  /** Light Background — default page surface. */
  background: "#F7F9FC",
} as const;

export const brandAssets = {
  /** Full horizontal logo (wordmark + TECHNOLOGY STUDIO), transparent, trimmed to the artwork. */
  logo: {
    src: "/branding/easky-logo-transparent.png",
    width: 1440,
    height: 382,
  },
  /** The supplied file, unmodified (archive / hand-off). */
  logoOriginal: "/branding/easky-logo-original.png",
  /** Blue SK signature isolated from the logo; basis of the app icons. */
  monogram: {
    src: "/branding/easky-monogram.png",
    width: 580,
    height: 288,
  },
} as const;
