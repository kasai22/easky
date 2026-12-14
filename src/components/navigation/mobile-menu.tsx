"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { trackAttrs } from "@/lib/analytics";
import { LinkPending, isActive, serviceIcons } from "./nav-parts";

const EASE = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.18 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const row: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.7, ease: EASE } },
  exit: { y: "110%", transition: { duration: 0.3, ease: EASE } },
};
const fade: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/**
 * Full-screen mobile navigation. It sits beneath the fixed header so the
 * header's morphing toggle doubles as the close control, and opens with a
 * circular reveal from the toggle's corner.
 */
export function MobileMenu({
  open,
  onClose,
  pathname,
  toggleRef,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  toggleRef: RefObject<HTMLButtonElement | null>;
}) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(pathname.startsWith("/services"));

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusTimer = setTimeout(() => panel?.querySelector<HTMLElement>("a, button")?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      // Trap focus within the toggle and the panel.
      const focusable = [toggleRef.current, ...Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))].filter(Boolean) as HTMLElement[];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, toggleRef]);

  const origin = "calc(100% - 2.6rem) 2.25rem";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0rem at ${origin})` }}
          animate={reduceMotion ? { opacity: 1 } : { clipPath: `circle(160% at ${origin})`, transition: { duration: 0.75, ease: EASE } }}
          exit={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0rem at ${origin})`, transition: { duration: 0.5, ease: EASE, delay: 0.12 } }}
          className="on-dark fixed inset-0 z-40 flex flex-col overflow-hidden bg-night pt-[4.5rem] text-white lg:hidden"
        >
          {/* ambience */}
          <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-accent/40 blur-3xl motion-safe:animate-float" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 size-72 rounded-full bg-accent-2/15 blur-3xl" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:48px_48px]"
          />

          <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-6 pt-8 pb-6 sm:px-10">
            <motion.p variants={fade} initial="hidden" animate="show" exit="exit" className="eyebrow mb-4 text-accent-2/80">
              Menu
            </motion.p>
            <motion.ul variants={list} initial="hidden" animate="show" exit="exit">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-white/10">
                    <div className="flex items-center justify-between overflow-hidden">
                      <motion.div variants={reduceMotion ? undefined : row} style={{ transformOrigin: "0 100%" }} className="flex-1">
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className="group/m relative flex items-baseline gap-4 py-4 active:opacity-70"
                        >
                          <span className={cn("w-6 font-mono text-xs transition-colors", active ? "text-accent-2" : "text-white/35 group-hover/m:text-accent-2")}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "text-[2rem] leading-none font-semibold tracking-[-0.03em] transition-[color,transform] duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/m:translate-x-2",
                              active ? "text-white" : "text-white/70 group-hover/m:text-white",
                            )}
                          >
                            {item.label}
                          </span>
                          {active && <span aria-hidden="true" className="size-2 self-center rounded-full bg-accent-2 shadow-[0_0_12px_2px_rgb(138_174_255/0.6)]" />}
                          {!item.children && (
                            <ArrowUpRight
                              aria-hidden="true"
                              className="ml-auto size-5 self-center text-white/30 transition-[transform,color] duration-500 ease-[var(--ease-out-soft)] group-hover/m:text-white motion-safe:group-hover/m:rotate-45"
                            />
                          )}
                          <LinkPending className="top-1/2 right-0 bg-accent-2" />
                        </Link>
                      </motion.div>
                      {item.children && (
                        <motion.button
                          variants={reduceMotion ? undefined : row}
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services"
                          className={cn(
                            "inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-300",
                            servicesOpen ? "border-accent-2/50 bg-white/10 text-white" : "border-white/15 text-white/70",
                          )}
                        >
                          <motion.span className="block" animate={{ rotate: servicesOpen ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE }}>
                            <ChevronDown aria-hidden="true" className="size-5" />
                          </motion.span>
                          <span className="sr-only">{servicesOpen ? "Hide" : "Show"} service pages</span>
                        </motion.button>
                      )}
                    </div>

                    {item.children && (
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.div
                            id="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-1 pb-4 pl-10">
                              {item.children.map((child, ci) => {
                                const Icon = serviceIcons[child.href] ?? LayoutGrid;
                                return (
                                  <motion.li
                                    key={child.href}
                                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: reduceMotion ? 0 : 0.08 + ci * 0.05, duration: 0.4, ease: EASE }}
                                  >
                                    <Link
                                      href={child.href}
                                      aria-current={pathname === child.href ? "page" : undefined}
                                      className="group/s relative flex min-h-12 items-center gap-3 rounded-xl px-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white active:bg-white/10"
                                    >
                                      <span className="grid size-8 place-items-center rounded-lg bg-white/5 text-accent-2 transition-colors group-hover/s:bg-accent group-hover/s:text-white">
                                        <Icon aria-hidden="true" className="size-4" />
                                      </span>
                                      <span className="flex-1">{child.label}</span>
                                      <ArrowRight aria-hidden="true" className="size-4 text-white/40 transition-transform duration-300 group-hover/s:translate-x-1 group-hover/s:text-white" />
                                      <LinkPending className="bg-accent-2" />
                                    </Link>
                                  </motion.li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </li>
                );
              })}
            </motion.ul>
          </nav>

          <motion.div variants={fade} initial="hidden" animate="show" exit="exit" className="relative border-t border-white/10 px-6 py-6 sm:px-10">
            <Link
              href="/contact"
              className="group/c relative flex h-14 items-center justify-between overflow-hidden rounded-full bg-accent pr-2 pl-6 font-medium text-white shadow-[0_14px_34px_-14px_rgb(21_94_239/0.9)] transition-transform active:scale-[0.98]"
              {...trackAttrs("primary_cta_click", { placement: "mobile_menu", cta_label: "Start a Project" })}
            >
              Start a Project
              <span className="grid size-10 place-items-center rounded-full bg-white text-accent transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover/c:rotate-[-45deg]">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} className="mt-4 block text-center text-sm text-muted-dark transition-colors hover:text-white" {...trackAttrs("email_click", { placement: "mobile_menu" })}>
                {siteConfig.email}
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
