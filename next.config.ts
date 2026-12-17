import type { NextConfig } from "next";

/**
 * Static export: the landing page is plain HTML/CSS/JS in `out/`, deployable
 * on any static host (the current site runs on Cloudflare Pages).
 * Cache Components and Partial Prefetching are not supported with
 * `output: "export"`, so they stay off. Images are pre-optimised to WebP at
 * build-asset time, so Next's runtime optimiser is not needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
