import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Required for static export — no Image Optimization API
  },
  // Helps on hosts like GitHub Pages / Apache that expect folder paths
  // trailingSlash: true,
};

export default nextConfig;
