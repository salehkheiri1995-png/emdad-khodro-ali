import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Always render metadata inside <head> so crawlers and social scrapers see it
  // without executing JavaScript (disables streamed metadata).
  htmlLimitedBots: /.*/,
};

export default nextConfig;
