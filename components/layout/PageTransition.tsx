"use client";

import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/constants/nav";
import { SITE } from "@/constants/site";

/*
 * The page-change wipe: a linen sheet slides up over the page, the route
 * changes under it, and it carries on up and off the top to show the new page.
 * A drawing swapped on the board. If the new page is slow to arrive, the top
 * rule (the strip) draws across while the sheet waits.
 *   0–400ms   the sheet rises from the foot (ease-in-out)
 *   then      router.push; after 250ms still waiting, the strip starts drawing
 *   on commit the sheet lifts off the top (500ms, strong ease-out)
 * Reduced motion: the sheet fades in and out instead of travelling.
 * Framer Motion owns route transitions (AGENTS.md).
 */
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const COVER = 0.4;
const REVEAL = 0.5;
const STRIP_DELAY_MS = 250;
// If a navigation never commits (an error, a cancelled request), stop
// covering the page rather than leave the visitor behind a blank sheet.
const GIVE_UP_MS = 10000;

type Phase = "idle" | "covering" | "covered" | "revealing";

/** The destination's name, lettered on the sheet as it passes. */
function labelFor(pathname: string): string {
  if (pathname === "/") return SITE.name;
  const item = NAV_ITEMS.find(
    (nav) => pathname === nav.href || pathname.startsWith(`${nav.href}/`)
  );
  return item?.label ?? "";
}

/**
 * The internal page a click is heading to, or null to leave the click alone:
 * new-tab and modified clicks, downloads, other sites, the CMS, and links
 * within the current page (#main, Back to top) all behave as normal.
 */
function wipeTarget(event: MouseEvent): URL | null {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  if (!(event.target instanceof Element)) return null;

  const anchor = event.target.closest("a");
  if (!anchor || !anchor.href) return null;
  if ((anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) {
    return null;
  }

  const url = new URL(anchor.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname.startsWith("/studio")) return null;
  if (url.pathname === window.location.pathname) return null;
  return url;
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [slow, setSlow] = useState(false);
  const phaseRef = useRef<Phase>("idle");
  const target = useRef("");
  const fromPath = useRef("");

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  /*
   * Capture phase on document. React's own listeners sit on document too and
   * were added first, so components' onClickCapture handlers (useSwipe
   * swallowing the click after a drag) have already run and can veto with
   * preventDefault. Link's onClick runs after this, still calls its own
   * onClick (the menu closing), then sees defaultPrevented and leaves the
   * navigation to us.
   */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const url = wipeTarget(event);
      if (!url) return;
      event.preventDefault();
      if (phaseRef.current !== "idle") return;

      target.current = `${url.pathname}${url.search}${url.hash}`;
      fromPath.current = window.location.pathname;
      router.prefetch(target.current);
      setLabel(labelFor(url.pathname));
      phaseRef.current = "covering";
      setPhase("covering");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // The new route has committed under the sheet: lift it.
  useEffect(() => {
    if (phase === "covered" && pathname !== fromPath.current) setPhase("revealing");
  }, [phase, pathname]);

  // While the sheet waits on a slow page: the strip, then the safety exit.
  useEffect(() => {
    if (phase !== "covered") {
      setSlow(false);
      return;
    }
    const strip = window.setTimeout(() => setSlow(true), STRIP_DELAY_MS);
    const giveUp = window.setTimeout(() => setPhase("revealing"), GIVE_UP_MS);
    return () => {
      window.clearTimeout(strip);
      window.clearTimeout(giveUp);
    };
  }, [phase]);

  const onSheetDone = () => {
    if (phase === "covering") {
      setPhase("covered");
      router.push(target.current);
    } else if (phase === "revealing") {
      setPhase("idle");
    }
  };

  const revealing = phase === "revealing";

  return (
    <>
      {phase !== "idle" && (
        <motion.div
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { transform: "translateY(100%)" }}
          animate={
            reduce
              ? { opacity: revealing ? 0 : 1 }
              : { transform: revealing ? "translateY(-100%)" : "translateY(0%)" }
          }
          transition={
            revealing
              ? { duration: reduce ? 0.2 : REVEAL, ease: EASE_OUT }
              : { duration: reduce ? 0.15 : COVER, ease: EASE_IN_OUT }
          }
          onAnimationComplete={onSheetDone}
          // A drafted sheet: ruled top and bottom edges, the lines that pass
          // over the page as it travels.
          className="fixed inset-0 z-[70] border-y border-ink bg-linen"
        >
          {label && (
            <p className="caption-mono absolute bottom-32 left-gutter md:bottom-48">{label}</p>
          )}
        </motion.div>
      )}

      <AnimatePresence>
        {slow && phase === "covered" && (
          <motion.div
            key="strip"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            // Creeps towards the end and never claims to finish on its own.
            animate={{ scaleX: 0.85, transition: { duration: 8, ease: [0.1, 0.7, 0.2, 1] } }}
            exit={{
              scaleX: 1,
              opacity: 0,
              transition: { scaleX: { duration: 0.2 }, opacity: { duration: 0.2, delay: 0.2 } },
            }}
            className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-ink"
          />
        )}
      </AnimatePresence>
    </>
  );
}
