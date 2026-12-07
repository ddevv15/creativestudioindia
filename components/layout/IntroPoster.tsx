"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/constants/services";

/**
 * True once the poster has run in this JS session. The site layout persists
 * across client navigations, but if it ever remounts (coming back from
 * /studio), the poster belongs to a full page load only and stays away.
 */
let played = false;

/**
 * The opening sheet: a title block laid on the drawing board, then lifted off
 * like the menu closing. CSS keyframes in globals.css run it from first paint,
 * before React hydrates; `data-intro` on <html> (lib/intro.ts) picks the full
 * version (first visit) or the short one (every load after).
 *
 *   full    100–800ms the header rule draws across · 250ms on, the name rises
 *           · 450ms on, the annotations fade in · 1600ms the sheet lifts (700ms)
 *   short   everything already in place · 200ms the sheet lifts (550ms)
 *
 * Any click or key skips straight to the lift. Reduced motion swaps every
 * movement for a fade. The poster is decorative: the header carries the name.
 */
export default function IntroPoster() {
  const [done, setDone] = useState(() => played);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    played = true;
    const poster = ref.current;
    // Not on <html> means the script didn't run: CSS already keeps it hidden.
    if (!poster || !document.documentElement.dataset.intro) {
      setDone(true);
      return;
    }

    // The poster's own animation is the lift (its delay is the hold).
    const [lift] = poster.getAnimations();
    if (!lift) {
      setDone(true);
      return;
    }
    lift.finished.then(() => setDone(true), () => setDone(true));

    const skip = () => {
      const delay = Number(lift.effect?.getTiming().delay ?? 0);
      if (Number(lift.currentTime ?? 0) < delay) lift.currentTime = delay;
      for (const piece of poster.getAnimations({ subtree: true })) {
        if (piece !== lift) piece.finish();
      }
    };
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="intro-poster fixed inset-0 z-[90] flex-col bg-offwhite px-gutter text-ink"
    >
      {/* Sits exactly on the header's rule, which takes over as the sheet lifts. */}
      <div className="flex h-nav shrink-0 items-end pb-[18px] md:pb-[22px]">
        <div className="intro-rule h-[2px] w-full origin-left bg-ink" />
      </div>

      <div className="intro-note mt-16 grid gap-4 font-mono text-[12px] leading-[1.3] tracking-[0.01em] text-stone [--d:450ms] md:grid-cols-[calc(var(--menu-x)+10px-var(--gutter))_1fr]">
        <p>Ahmedabad, India</p>
        <p>{SERVICES.map((service) => service.name).join(" · ")}</p>
      </div>

      <div className="mt-auto pb-32 md:pb-48">
        <p className="intro-note caption-mono [--d:600ms]">Principal designer Jignesh Patel</p>
        <p className="mt-16 text-[64px] font-normal leading-none tracking-[-0.03em] md:text-[112px] lg:text-[136px]">
          <span className="block overflow-hidden">
            <span className="intro-line block [--d:250ms]">Creative Studio</span>
          </span>
          <span className="block overflow-hidden">
            <span className="intro-line block [--d:340ms]">India</span>
          </span>
        </p>
      </div>
    </div>
  );
}
