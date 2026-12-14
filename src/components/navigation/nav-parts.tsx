"use client";

import Link, { useLinkStatus } from "next/link";
import { useRef, type ComponentProps, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, CodeXml, LayoutGrid, PenTool, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export const serviceIcons: Record<string, LucideIcon> = {
  "/services": LayoutGrid,
  "/services/web-design": PenTool,
  "/services/web-development": CodeXml,
};

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}


/**
 * Text that rolls up to reveal an identical copy on hover. Needs a
 * `group/nav` ancestor. The duplicate is hidden from assistive tech.
 */
export function RollText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <span className="block transition-transform duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/nav:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/nav:translate-y-0">
        {children}
      </span>
    </span>
  );
}

/** A small pulsing dot shown inside a <Link> while its navigation is pending. */
export function LinkPending({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-1.5 right-1.5 size-1.5 rounded-full bg-accent transition-opacity duration-200",
        pending ? "animate-pulse opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}

/**
 * Primary call to action with a magnetic pull towards the cursor, a light
 * sweep across the surface and an arrow that exits and re-enters on hover.
 */
export function MagneticCta({ className, children, ...props }: ComponentProps<typeof Link> & { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className="hidden sm:block">
      <Link
        {...props}
        className={cn(
          "group/cta relative isolate inline-flex h-10 items-center gap-2 overflow-hidden rounded-full bg-accent pr-4 pl-5 text-[0.9rem] font-medium text-white",
          "shadow-[0_8px_24px_-12px_rgb(21_94_239/0.7)] transition-[box-shadow,background-color] duration-300 hover:bg-accent-deep hover:shadow-[0_14px_30px_-12px_rgb(21_94_239/0.9)] active:scale-[0.97]",
          className,
        )}
      >
        {/* light sweep */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-[var(--ease-out-soft)] motion-safe:group-hover/cta:translate-x-[320%] motion-safe:group-hover/cta:opacity-100"
        />
        <span>{children}</span>
        <span aria-hidden="true" className="relative grid size-6 place-items-center overflow-hidden rounded-full bg-white/15 transition-colors duration-300 group-hover/cta:bg-white/25">
          <ArrowRight className="size-3.5 transition-transform duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/cta:translate-x-6" />
          <ArrowRight className="absolute size-3.5 -translate-x-6 transition-transform duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/cta:translate-x-0" />
        </span>
      </Link>
    </motion.div>
  );
}

/** Two-line menu icon that morphs into a close cross. */
export function MenuToggle({ open, onToggle, ref }: { open: boolean; onToggle: () => void; ref?: React.Ref<HTMLButtonElement> }) {
  const reduceMotion = useReducedMotion();
  const t = reduceMotion ? { duration: 0 } : { duration: 0.45, ease: EASE };
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={open ? "mobile-menu" : undefined}
      whileTap={reduceMotion ? undefined : { scale: 0.9 }}
      className={cn(
        "relative inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
        open ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink/40",
      )}
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <span aria-hidden="true" className="relative block h-3 w-[1.15rem]">
        <motion.span className="absolute left-0 h-[1.5px] w-full rounded-full bg-current" initial={false} animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }} transition={t} />
        <motion.span
          className="absolute right-0 h-[1.5px] rounded-full bg-current"
          initial={false}
          animate={open ? { bottom: "50%", y: "50%", rotate: -45, width: "100%" } : { bottom: "0%", y: "0%", rotate: 0, width: "65%" }}
          transition={t}
        />
      </span>
    </motion.button>
  );
}
