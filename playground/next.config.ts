import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Older addresses from before the folder layout, kept so links still work.
  async redirects() {
    return [
      { source: "/products", destination: "/", permanent: false },
      { source: "/search", destination: "/", permanent: false },
      { source: "/playbooks", destination: "/docs", permanent: false },
      { source: "/projects", destination: "/docs", permanent: false },
      { source: "/research", destination: "/docs", permanent: false },
      { source: "/assets", destination: "/design-system", permanent: false },
      { source: "/login", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
