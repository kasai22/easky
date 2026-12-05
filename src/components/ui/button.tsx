import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { trackAttrs, type AnalyticsEvent, type AnalyticsProps } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-soft)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white shadow-[0_8px_24px_-12px_rgb(21_94_239/0.7)] hover:bg-accent-deep hover:shadow-[0_12px_28px_-12px_rgb(21_94_239/0.85)]",
  secondary: "border border-line-strong bg-white text-ink hover:border-ink/40 hover:bg-white",
  ghost: "text-ink hover:text-accent px-0!",
  light: "bg-white text-night hover:bg-tint",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Show an arrow that moves on hover. */
  arrow?: boolean;
  external?: boolean;
  track?: { event: AnalyticsEvent; props?: AnalyticsProps };
}

export function ButtonLink({ variant = "primary", size = "md", className, children, arrow = true, external = false, track, ...props }: ButtonLinkProps) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link className={buttonClasses({ variant, size, className })} {...extra} {...(track ? trackAttrs(track.event, track.props) : {})} {...props}>
      <span>{children}</span>
      {arrow && (
        <Icon
          aria-hidden="true"
          className={cn(
            "size-4 transition-transform duration-300 ease-[var(--ease-out-soft)]",
            external ? "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" : "group-hover/btn:translate-x-1",
          )}
        />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Link>
  );
}

/** Inline text link with an animated arrow. */
export function ArrowLink({
  href,
  children,
  className,
  tone = "light",
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  external?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group/link inline-flex items-center gap-1.5 font-medium underline-offset-4 transition-colors hover:underline",
        tone === "light" ? "text-accent hover:text-accent-deep" : "text-accent-2 hover:text-white",
        className,
      )}
    >
      {children}
      <Icon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Link>
  );
}
