import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable static optimization for error pages (workaround for Next.js 16 prerendering bug)
  output: undefined,
};

export default nextConfig;
