"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_ITEMS } from "@/constants/nav";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * The menu below lg, after spasmdesign.in: a drawer half the screen wide slides
 * in from the right under the header, the page behind dims, and the five pages
 * sit in ruled rows. Tapping the dimmed page closes it. Framer owns the motion.
 */
export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <div id="site-menu" className="fixed inset-0 z-[55] lg:hidden">
          <motion.button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.nav
            aria-label="Main"
            className="absolute bottom-0 right-0 top-0 w-1/2 overflow-y-auto bg-offwhite pt-nav text-ink"
            initial={reduce ? { opacity: 0 } : { transform: "translateX(100%)" }}
            animate={reduce ? { opacity: 1 } : { transform: "translateX(0%)" }}
            exit={reduce ? { opacity: 0 } : { transform: "translateX(100%)" }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <ul className="px-16">
              {NAV_ITEMS.map((item) => {
                const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href} className="border-b border-ink/15">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex min-h-[46px] items-center text-[14px] font-medium uppercase",
                        current ? "text-ink" : "text-ink/80"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
