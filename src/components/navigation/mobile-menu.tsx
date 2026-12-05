"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { trackAttrs } from "@/lib/analytics";
import { Logo } from "./logo";

export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(pathname.startsWith("/services"));

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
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
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div
            className="absolute inset-0 bg-night/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "tween", duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-night text-white"
          >
            {/* Light bar, matching the site header, so the logo sits on a light field. */}
            <div className="flex h-[4.5rem] items-center justify-between border-b border-line bg-canvas px-6 text-ink">
              <Logo size="sm" />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-white"
              >
                <X aria-hidden="true" className="size-5" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <nav aria-label="Mobile" className="on-dark flex-1 overflow-y-auto px-6 py-6">
              <ul className="space-y-1">
                {mainNav.map((item, i) => {
                  const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduceMotion ? 0 : 0.06 + i * 0.04, duration: 0.35 }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn("flex flex-1 items-center gap-4 py-4 text-2xl font-medium tracking-tight", active ? "text-white" : "text-white/75")}
                        >
                          <span className="font-mono text-xs text-accent-2">{String(i + 1).padStart(2, "0")}</span>
                          {item.label}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            onClick={() => setServicesOpen((v) => !v)}
                            aria-expanded={servicesOpen}
                            aria-controls={servicesOpen ? "mobile-services" : undefined}
                            className="inline-flex size-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10"
                          >
                            <ChevronDown aria-hidden="true" className={cn("size-5 transition-transform", servicesOpen && "rotate-180")} />
                            <span className="sr-only">{servicesOpen ? "Hide" : "Show"} service pages</span>
                          </button>
                        )}
                      </div>
                      {item.children && servicesOpen && (
                        <ul id="mobile-services" className="mb-4 ml-9 space-y-1">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-white/80 hover:bg-white/5 hover:text-white">
                                {child.label}
                                <ArrowRight aria-hidden="true" className="size-4" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="on-dark border-t border-white/10 p-6">
              <Link
                href="/contact"
                className={buttonClasses({ variant: "primary", size: "lg", className: "w-full" })}
                {...trackAttrs("primary_cta_click", { placement: "mobile_menu", cta_label: "Start a Project" })}
              >
                Start a Project
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              {siteConfig.email && (
                <a href={`mailto:${siteConfig.email}`} className="mt-4 block text-center text-sm text-muted-dark hover:text-white" {...trackAttrs("email_click", { placement: "mobile_menu" })}>
                  {siteConfig.email}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
