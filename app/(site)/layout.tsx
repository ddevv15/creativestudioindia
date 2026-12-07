import Footer from "@/components/layout/Footer";
import IntroPoster from "@/components/layout/IntroPoster";
import Nav from "@/components/layout/Nav";
import PageTransition from "@/components/layout/PageTransition";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { INTRO_SCRIPT } from "@/lib/intro";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Must run before the poster is parsed, so it paints in the right version. */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <IntroPoster />
      {/* First focusable element on every page: jumps keyboard users past the header. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gutter focus:top-16 focus:z-[100] focus:bg-ink focus:px-16 focus:py-8 focus:text-[13px] focus:text-offwhite"
      >
        Skip to content
      </a>
      <Nav />
      {/*
        Everything the open menu covers. Nav marks this inert while the menu is
        open, so focus can't wander behind it. #top is the footer's "Back to
        top" target.
      */}
      <div id="site-content">
        <span id="top" />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      <ScrollReveal />
      <PageTransition />
    </>
  );
}
