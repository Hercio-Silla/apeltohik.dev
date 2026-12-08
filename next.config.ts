import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/design", destination: "/", permanent: false },
      { source: "/ios", destination: "/", permanent: false },
      { source: "/projects/lian-lafaek", destination: "/projects/lafaek", permanent: true },
    ];
  },
};

export default nextConfig;
