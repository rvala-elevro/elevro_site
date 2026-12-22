import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "elevro\\.com" }], destination: "https://www.elevro.com/:path*", permanent: true },
      { source: "/about-us/overview", destination: "/about-us", permanent: true },
      { source: "/about-us/careers", destination: "/careers", permanent: true },
      { source: "/about-us/partnerships", destination: "/about-us", permanent: true },
    ];
  },
};
export default nextConfig;
