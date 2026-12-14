import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "https://e9cwq4w7punvx7-3000.proxy.runpod.net",
    "*.ngrok-free.dev",
  ],
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    // Keep in step with sectorRedirects in src/data/sectors.ts
    return [
      ['edtech', 'education'],
      ['industry-5', 'manufacturing'],
      ['fintech', 'financial-services'],
    ].map(([from, to]) => ({
      source: `/solutions/${from}`,
      destination: `/solutions/${to}`,
      permanent: true,
    }));
  },
  outputFileTracingIncludes: {
    '/api/consultation': ['./config/email-settings.txt'],
    '/api/contact': ['./config/email-settings.txt'],
    '/api/apply': ['./config/email-settings.txt'],
  },
};

export default nextConfig;
