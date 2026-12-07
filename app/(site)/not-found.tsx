import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Creative Studio India",
  robots: { index: false },
};

const ROUTES = [
  { label: "Projects", note: "The studio's work, built and on the boards", href: "/projects" },
  { label: "Studio", note: "Jignesh Patel and the team", href: "/about" },
  { label: "Contact", note: "Start a conversation about a project", href: "/contact" },
];

/**
 * The 404 sheet. A charcoal band stands where a page's banner would be: some
 * missing URLs sit on routes whose header is transparent at scroll 0
 * (/projects/<slug>), and off-white header text needs a dark ground there.
 */
export default function NotFound() {
  return (
    <>
      <section className="flex min-h-[62svh] flex-col justify-end bg-charcoal px-gutter pb-32 pt-nav md:pb-48">
        <p className="font-mono text-[12px] leading-[1.3] tracking-[0.01em] text-offwhite/80">404</p>
        <h1 className="mt-16 text-[64px] font-normal leading-none tracking-[-0.03em] text-offwhite md:text-[112px] lg:text-[136px]">
          Not found
        </h1>
      </section>

      <section className="grid grid-cols-12 gap-x-[10px] px-gutter py-64 lg:py-96">
        <p className="col-span-12 max-w-[30ch] text-[20px] leading-[1.35] text-ink md:col-span-5 md:text-[24px]">
          This page has moved, or was never drawn.
        </p>

        <ul className="col-span-12 mt-48 md:col-span-6 md:col-start-7 md:mt-0">
          {ROUTES.map((route) => (
            <li key={route.href} className="border-t border-ink/20 last:border-b">
              <Link
                href={route.href}
                className="group flex min-h-[44px] flex-col gap-4 py-16 md:flex-row md:items-baseline md:justify-between md:gap-16"
              >
                <span className="text-[20px] leading-[1.3] text-ink">{route.label}</span>
                <span className="text-[15px] leading-[1.55] text-stone transition-colors duration-200 group-hover:text-ink">
                  {route.note} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
