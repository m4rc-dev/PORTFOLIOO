import type { NextConfig } from "next";
import { headers } from "./src/lib/routing";
const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { globalNotFound: true },
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  headers,
  async rewrites() {
    return [
      { source: "/", destination: "/en/" },
      { source: "/resume/", destination: "/resume.pdf" },
    ];
  },
};
export default config;
