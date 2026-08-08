import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {},
  images: {
    formats: ["image/avif", "image/webp"]
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...(config.watchOptions || {}),
        ignored: ["**/node_modules/**", "**/.git/**", "**/AGENTS.md", "**/sources/**"]
      };
    }

    return config;
  }
};

export default nextConfig;
