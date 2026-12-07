import type { NavItem } from "@/types";

/** Every top-level page: the header, the menu drawer and the footer. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Studio", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Sketches", href: "/sketches" },
  { label: "Contact", href: "/contact" },
];

/**
 * Routes that open on a full-bleed image. The header sits transparent, with
 * white text, over these, but only at scroll 0. Once the page moves it's solid
 * (spec 0002).
 *
 * Matched during render (not in an effect) so the header never flashes the
 * wrong colour on first paint.
 */
const OVERLAY_HERO_ROUTES: RegExp[] = [
  /^\/$/, // hero slider
  /^\/projects$/, // banner with the page title
  /^\/about$/, // Studio: banner with the page title
  /^\/services$/, // banner with the page title
  /^\/sketches$/, // charcoal hero
  /^\/projects\/[^/]+$/, // project detail: full-viewport cover image
];

export function hasOverlayHero(pathname: string): boolean {
  return OVERLAY_HERO_ROUTES.some((route) => route.test(pathname));
}
