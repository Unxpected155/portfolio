import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site is plain files, served free by Cloudflare (commercial use allowed).
  output: "export",
  // No image server in a static export; the images are already sized and compressed in /public.
  images: { unoptimized: true },
  // Hide the Next.js dev indicator badge (the floating "N") during local dev.
  devIndicators: false,
  // Don't auto-generate AGENTS.md on dev start.
  agentRules: false,
};

export default nextConfig;
