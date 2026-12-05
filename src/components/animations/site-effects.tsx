"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track, type AnalyticsEvent, type AnalyticsProps } from "@/lib/analytics";

/**
 * Site-wide progressive enhancements, mounted once in the root layout:
 *  1. Scroll reveal for any element with `data-reveal` (CSS does the motion;
 *     content is never hidden without JS or with reduced motion).
 *  2. Declarative analytics: clicks on `[data-track]` elements are tracked,
 *     so Server Components never need to become Client Components for it.
 *  3. page_view events on route change.
 */
export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    track("page_view", { page_path: pathname, referrer: document.referrer ? new URL(document.referrer).hostname : undefined });
    if (pathname.startsWith("/services/")) track("service_page_view", { service_type: pathname.split("/")[2] });
    if (pathname.startsWith("/work/")) track("case_study_view", { project_slug: pathname.split("/")[2] });
  }, [pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observe = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)").forEach((el) => observer.observe(el));
    };
    observe();
    // Pick up content streamed or rendered after navigation.
    const mutations = new MutationObserver(observe);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!target) return;
      const props: AnalyticsProps = { page_path: window.location.pathname };
      for (const [key, value] of Object.entries(target.dataset)) {
        if (key.startsWith("track") && key !== "track") {
          const name = key.slice(5).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`).replace(/^_/, "");
          props[name] = value;
        }
      }
      track(target.dataset.track as AnalyticsEvent, props);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
