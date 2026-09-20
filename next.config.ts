import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app is previewed behind a sandbox proxy host (e.g. https://3000-xyz.e2b.app),
  // so allow those hosts to fetch dev assets. Dev-only, ignored in production.
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
