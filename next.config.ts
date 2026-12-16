import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old sketches page is gone.
  async redirects() {
    return [{ source: "/sketches", destination: "/services", permanent: true }];
  },
  turbopack: {
    root: __dirname,
  },
  images: {
    // Every quality the site requests: 70 (hero slides), 75 (SanityImage default).
    qualities: [70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
