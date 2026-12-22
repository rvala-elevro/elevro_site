import type { NextConfig } from "next";
import { firstNote } from "./lib/resource-navigation";

const legacyQuizPath = "/resources/first-note";
const apexHost = { type: "host", value: "elevro\\.com" } as const;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: legacyQuizPath, has: [apexHost], destination: `https://www.elevro.com${firstNote.href}`, permanent: true },
      { source: "/:path*", has: [apexHost], destination: "https://www.elevro.com/:path*", permanent: true },
      { source: legacyQuizPath, destination: firstNote.href, permanent: true },
      { source: "/about-us/overview", destination: "/about-us", permanent: true },
      { source: "/about-us/careers", destination: "/careers", permanent: true },
      { source: "/about-us/partnerships", destination: "/about-us", permanent: true },
    ];
  },
};
export default nextConfig;
