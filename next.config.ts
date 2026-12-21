import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // The app has two root layouts (EN and ES); a global 404 composes both.
    globalNotFound: true,
  },
  // Legacy category slugs (before "&" was slugified as "and") still receive
  // impressions and visits from old links; send them to the current URL.
  async redirects() {
    return [
      {
        source: "/categories/urgency-scarcity",
        destination: "/categories/urgency-and-scarcity",
        permanent: true,
      },
      {
        source: "/es/categories/urgency-scarcity",
        destination: "/es/categories/urgency-and-scarcity",
        permanent: true,
      },
      {
        source: "/categories/trust-authority-abuse",
        destination: "/categories/trust-and-authority-abuse",
        permanent: true,
      },
      {
        source: "/es/categories/trust-authority-abuse",
        destination: "/es/categories/trust-and-authority-abuse",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
