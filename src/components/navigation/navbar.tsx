"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { trackAttrs } from "@/lib/analytics";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  const navItems = mainNav.filter((item) => item.href !== "/contact" && item.href !== "/");

  return (
    <>
      {/* Always a light bar: the brand logo's navy lettering needs a light field. */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-canvas/95 backdrop-blur-xl backdrop-saturate-150">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Logo size="md" preload />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                const linkClass = cn(
                  "relative rounded-full px-4 py-2 text-[0.94rem] font-medium transition-colors",
                  "text-ink-soft/80 hover:text-ink",
                  active && "text-ink",
                );
                const indicator = active && (
                  <motion.span
                    layoutId="nav-indicator"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-accent"
                  />
                );

                if (item.children) {
                  return (
                    <li
                      key={item.href}
                      ref={servicesRef}
                      className="relative flex items-center"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <Link href={item.href} className={cn(linkClass, "pr-1.5")} aria-current={pathname === item.href ? "page" : undefined}>
                        {item.label}
                        {indicator}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls={servicesOpen ? "services-menu" : undefined}
                        aria-label="Show service pages"
                        onClick={() => setServicesOpen((v) => !v)}
                        className="-ml-1 rounded-full p-1.5 text-muted transition-colors hover:text-ink"
                      >
                        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", servicesOpen && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            id="services-menu"
                            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-full left-0 pt-3"
                          >
                            <ul className="w-[22rem] rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-24px_rgb(7_26_51/0.35)]">
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-canvas focus-visible:bg-canvas"
                                    aria-current={pathname === child.href ? "page" : undefined}
                                  >
                                    <span>
                                      <span className="block font-medium text-ink">{child.label}</span>
                                      <span className="mt-0.5 block text-sm text-muted">{child.description}</span>
                                    </span>
                                    <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                      {item.label}
                      {indicator}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={buttonClasses({ variant: "primary", className: "hidden h-10 px-5 text-[0.9rem] sm:inline-flex" })}
              {...trackAttrs("primary_cta_click", { placement: "navbar", cta_label: "Start a Project" })}
            >
              Start a Project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-menu" : undefined}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-white lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
