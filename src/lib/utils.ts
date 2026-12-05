import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know the custom font-size tokens from globals.css
 * (`--text-display`, `--text-h1` …); otherwise it treats `text-h2` as a
 * colour and drops it when a colour class such as `text-ink` follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "lead"],
      color: ["canvas", "ink", "ink-soft", "night", "night-2", "night-line", "accent", "accent-deep", "accent-2", "tint", "line", "line-strong", "muted", "muted-dark", "success", "danger"],
      radius: ["card", "frame"],
      ease: ["out-soft"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
