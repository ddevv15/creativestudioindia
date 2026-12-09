import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import { SITE } from "@/constants/site";
import { siteUrl } from "@/lib/seo";
import { Providers } from "./providers";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  // 300: the location line on /projects cards.
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Captions and meta lines (location, year, "Sketch"), per spec 0002.
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.name,
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: [SITE.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: lib/intro.ts sets data-intro on <html> before
    // React hydrates. It covers this one element's attributes only.
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      {/* Extensions like Grammarly stamp attributes onto <body> before React
          hydrates. This silences only that mismatch, on this one element. */}
      <body className="bg-offwhite text-ink" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
