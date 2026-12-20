import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  // Keep the repository's existing agent instructions under source control.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
