"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, type Variants } from "motion/react";
import { ArrowRight, ChevronDown, LayoutGrid } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { trackAttrs } from "@/lib/analytics";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { LinkPending, MagneticCta, MenuToggle, RollText, isActive, serviceIcons } from "./nav-parts";

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 34, mass: 0.7 } as const;

const panel: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.97, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.32, ease: EASE, staggerChildren: 0.045, delayChildren: 0.05 } },
  exit: { opacity: 0, y: 6, scale: 0.98, filter: "blur(4px)", transition: { duration: 0.18, ease: EASE } },
};
const panelItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [panelHover, setPanelHover] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Scroll: condense the bar and draw a reading-progress line.
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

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

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Hover intent: open at once, close after a short grace period.
  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  const navItems = mainNav.filter((item) => item.href !== "/contact" && item.href !== "/");

  return (
    <>
      {/* Always a light bar: the brand logo's navy lettering needs a light field. */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b bg-white transition-[border-color,box-shadow] duration-500 ease-[var(--ease-out-soft)]",
          scrolled || menuOpen ? "border-line shadow-[0_10px_30px_-18px_rgb(7_26_51/0.28)]" : "border-line/70",
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className={cn("container-x flex items-center justify-between gap-6 transition-[height] duration-500 ease-[var(--ease-out-soft)]", scrolled ? "h-16" : "h-[4.5rem]")}>
          <motion.div whileHover={reduceMotion ? undefined : { scale: 1.03 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} transition={SPRING}>
            <Logo size="md" preload />
          </motion.div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHovered(null)}>
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                const highlighted = hovered === item.href || (item.children && servicesOpen);
                const linkClass = cn(
                  "group/nav relative flex items-center rounded-full px-4 py-2 text-[0.94rem] font-medium transition-colors duration-300",
                  active || highlighted ? "text-ink" : "text-ink-soft/75",
                );
                const pill = highlighted && (
                  <motion.span layoutId="nav-hover" transition={reduceMotion ? { duration: 0 } : SPRING} className="absolute inset-0 -z-10 rounded-full bg-tint" aria-hidden="true" />
                );
                const indicator = active && (
                  <motion.span
                    layoutId="nav-indicator"
                    transition={reduceMotion ? { duration: 0 } : SPRING}
                    className="absolute -bottom-[0.3rem] left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                );

                if (item.children) {
                  return (
                    <li
                      key={item.href}
                      ref={servicesRef}
                      className="relative isolate flex items-center rounded-full"
                      onMouseEnter={() => {
                        setHovered(item.href);
                        openServices();
                      }}
                      onMouseLeave={closeServicesSoon}
                      onFocus={() => setHovered(item.href)}
                    >
                      {pill}
                      <Link href={item.href} className={cn(linkClass, "pr-1")} aria-current={pathname === item.href ? "page" : undefined}>
                        <RollText>{item.label}</RollText>
                        <LinkPending />
                        {indicator}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls={servicesOpen ? "services-menu" : undefined}
                        aria-label="Show service pages"
                        onClick={() => setServicesOpen((v) => !v)}
                        className="mr-1.5 rounded-full p-1 text-muted transition-colors hover:text-ink"
                      >
                        <motion.span className="block" animate={{ rotate: servicesOpen ? 180 : 0 }} transition={reduceMotion ? { duration: 0 } : SPRING}>
                          <ChevronDown aria-hidden="true" className="size-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            id="services-menu"
                            variants={reduceMotion ? undefined : panel}
                            initial={reduceMotion ? { opacity: 0 } : "hidden"}
                            animate={reduceMotion ? { opacity: 1 } : "show"}
                            exit={reduceMotion ? { opacity: 0 } : "exit"}
                            style={{ transformOrigin: "1.5rem 0" }}
                            className="absolute top-full -left-4 pt-4"
                          >
                            {/* notch */}
                            <span aria-hidden="true" className="absolute top-[0.7rem] left-10 z-10 size-3 rotate-45 rounded-[3px] border-t border-l border-line bg-white" />
                            <div className="grid w-[40rem] grid-cols-[1fr_15rem] gap-2 rounded-2xl border border-line bg-white p-2 shadow-[0_30px_70px_-28px_rgb(7_26_51/0.4)]">
                              <ul className="relative p-1" onMouseLeave={() => setPanelHover(null)}>
                                {item.children.map((child) => {
                                  const Icon = serviceIcons[child.href] ?? LayoutGrid;
                                  const current = pathname === child.href;
                                  return (
                                    <motion.li key={child.href} variants={reduceMotion ? undefined : panelItem}>
                                      <Link
                                        href={child.href}
                                        onMouseEnter={() => setPanelHover(child.href)}
                                        onFocus={() => setPanelHover(child.href)}
                                        className="group/item relative isolate flex items-start gap-3.5 rounded-xl px-3 py-3"
                                        aria-current={current ? "page" : undefined}
                                      >
                                        {panelHover === child.href && (
                                          <motion.span layoutId="services-hover" transition={reduceMotion ? { duration: 0 } : SPRING} className="absolute inset-0 -z-10 rounded-xl bg-canvas" aria-hidden="true" />
                                        )}
                                        <span
                                          className={cn(
                                            "grid size-10 shrink-0 place-items-center rounded-lg border transition-[background-color,border-color,color] duration-300",
                                            current ? "border-accent bg-accent text-white" : "border-line bg-white text-accent group-hover/item:border-accent group-hover/item:bg-accent group-hover/item:text-white",
                                          )}
                                        >
                                          <Icon aria-hidden="true" className="size-[1.15rem] transition-transform duration-500 ease-[var(--ease-out-soft)] motion-safe:group-hover/item:-rotate-12 motion-safe:group-hover/item:scale-110" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                          <span className="flex items-center gap-2 font-medium text-ink">
                                            {child.label}
                                            {current && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                                          </span>
                                          <span className="mt-0.5 block text-sm leading-snug text-muted">{child.description}</span>
                                        </span>
                                        <ArrowRight
                                          aria-hidden="true"
                                          className="mt-1 size-4 shrink-0 -translate-x-2 text-accent opacity-0 transition-[transform,opacity] duration-300 ease-[var(--ease-out-soft)] group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100"
                                        />
                                        <LinkPending />
                                      </Link>
                                    </motion.li>
                                  );
                                })}
                              </ul>

                              <motion.div variants={reduceMotion ? undefined : panelItem} className="on-dark relative flex flex-col justify-between overflow-hidden rounded-xl bg-night p-5 text-white">
                                <span aria-hidden="true" className="absolute -top-10 -right-10 size-36 rounded-full bg-accent/50 blur-2xl motion-safe:animate-float" />
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgb(255_255_255)_1px,transparent_1px)] [background-size:14px_14px]"
                                />
                                <div className="relative">
                                  <p className="eyebrow text-accent-2">Have a project?</p>
                                  <p className="mt-2 text-lg leading-snug font-semibold tracking-tight">Tell us what you&apos;re trying to achieve.</p>
                                </div>
                                <Link
                                  href="/contact"
                                  className="group/go relative mt-6 inline-flex items-center gap-2 self-start text-sm font-medium text-white"
                                  {...trackAttrs("primary_cta_click", { placement: "services_menu", cta_label: "Start a Project" })}
                                >
                                  <span className="relative">
                                    Start a Project
                                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent-2 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover/go:scale-x-100" />
                                  </span>
                                  <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-[background-color,transform] duration-300 group-hover/go:translate-x-1 group-hover/go:bg-accent">
                                    <ArrowRight aria-hidden="true" className="size-3.5" />
                                  </span>
                                </Link>
                              </motion.div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={item.href} className="relative isolate rounded-full" onMouseEnter={() => setHovered(item.href)} onFocus={() => setHovered(item.href)}>
                    {pill}
                    <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                      <RollText>{item.label}</RollText>
                      <LinkPending />
                      {indicator}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <MagneticCta href="/contact" {...trackAttrs("primary_cta_click", { placement: "navbar", cta_label: "Start a Project" })}>
              Start a Project
            </MagneticCta>
            <MenuToggle ref={toggleRef} open={menuOpen} onToggle={() => (menuOpen ? closeMenu() : setMenuOpen(true))} />
          </div>
        </div>

        {/* reading progress */}
        <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-accent via-accent to-accent-2" />
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} toggleRef={toggleRef} />
    </>
  );
}
