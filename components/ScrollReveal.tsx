"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Drives every `[data-reveal]` element on the page (spec 0002). GSAP
 * ScrollTrigger decides when a tile has entered. The transition itself is CSS
 * in globals.css, so it runs off the main thread while images decode.
 *
 * Mounted once in the site layout and re-run per route, because the layout
 * survives App Router navigations. A page can also stream in after this effect
 * has run (app/(site)/loading.tsx holds its place meanwhile), so elements that
 * arrive later are picked up as they enter the DOM; otherwise they would stay
 * in the dimmed state forever.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const armed = new WeakSet<Element>();
    const triggers: ScrollTrigger[] = [];

    const arm = () => {
      const fresh = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
      ).filter((element) => !armed.has(element));
      if (fresh.length === 0) return;

      const below: HTMLElement[] = [];
      fresh.forEach((element) => {
        armed.add(element);
        // Anything already on screen is revealed before the dimmed state
        // reaches it, so the first viewport never flickers down and back up.
        if (element.getBoundingClientRect().top < window.innerHeight) {
          element.setAttribute("data-revealed", "");
        } else {
          below.push(element);
        }
      });

      if (below.length > 0) {
        triggers.push(
          ...ScrollTrigger.batch(below, {
            start: "top 92%",
            once: true,
            onEnter: (elements) =>
              elements.forEach((element) => element.setAttribute("data-revealed", "")),
          })
        );
        ScrollTrigger.refresh();
      }
    };

    arm();
    document.documentElement.setAttribute("data-reveal-ready", "");

    const observer = new MutationObserver(arm);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [pathname]);

  return null;
}
