"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, hasOverlayHero } from "@/constants/nav";
import MenuOverlay from "./MenuOverlay";

/** Read at call time: `--nav-h` is responsive (56px → 78px at md). */
function navHeight(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  return parseFloat(value) || 78;
}

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The header, after spasmdesign.in: the name on the left, the five pages in
 * small caps on the right (the current one full strength, the rest at 80%).
 * Below lg the links fold into a menu button that opens a drawer from the
 * right (MenuOverlay).
 *
 * It sits transparent with white text over a full-bleed hero at scroll 0,
 * hides while scrolling down, and comes back solid on the way up. GSAP
 * ScrollTrigger owns the scroll reading, per AGENTS.md.
 */
export default function Nav({ hasLogo }: { hasLogo: boolean }) {
  const pathname = usePathname();
  const overlayRoute = hasOverlayHero(pathname);

  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setAtTop(window.scrollY < 8);
    setHidden(false);

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setAtTop(y < 8);
        // Down past the bar's own height hides it. Any upward scroll restores it.
        setHidden(self.direction === 1 && y > navHeight());
      },
    });

    return () => trigger.kill();
  }, [pathname]);

  // While open: the page behind is inert and doesn't scroll, and Escape closes
  // the drawer and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return;

    const content = document.getElementById("site-content");
    const root = document.documentElement;
    root.style.overflow = "hidden";
    if (content) content.inert = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.style.overflow = "";
      if (content) content.inert = false;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // The drawer never outlives a navigation.
  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);
  const transparent = !open && overlayRoute && atTop;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] h-nav px-gutter font-sans transition-[transform,background-color,color] duration-300 ease-in-out",
          transparent ? "bg-transparent text-offwhite" : "bg-offwhite text-ink",
          hidden && !open && "-translate-y-full"
        )}
      >
        <div className="flex h-full items-center justify-between gap-24">
          <Link
            href="/"
            onClick={close}
            aria-label={hasLogo ? "Creative Studio India, home" : undefined}
            className="hit-area whitespace-nowrap text-[18px] font-medium uppercase leading-none tracking-[0.02em] md:text-[24px]"
          >
            {hasLogo ? (
              // Over a photograph the logo is knocked out to white to match the
              // header's white text.
              <Image
                src="/logo.svg"
                alt=""
                width={240}
                height={48}
                unoptimized
                priority
                className={cn("h-[28px] w-auto md:h-[36px]", transparent && "brightness-0 invert")}
              />
            ) : (
              "Creative Studio India"
            )}
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-[56px] lg:flex">
            {NAV_ITEMS.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "hit-area text-[14px] font-medium uppercase leading-[1.65] transition-opacity duration-200 hover:opacity-100",
                    current ? "opacity-100" : "opacity-80"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Menu"}
            onClick={() => setOpen((value) => !value)}
            className="-mr-[13px] flex size-[44px] items-center justify-center lg:hidden"
          >
            {/* Three lines, the middle one shorter, fold into a cross. */}
            <span aria-hidden="true" className="relative block h-[12px] w-[18px]">
              <span
                className={cn(
                  "absolute right-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300",
                  open && "translate-y-[5.25px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute right-0 top-[5.25px] h-[1.5px] w-[12px] bg-current transition-opacity duration-200",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 right-0 h-[1.5px] w-full bg-current transition-transform duration-300",
                  open && "-translate-y-[5.25px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </header>

      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
