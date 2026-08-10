import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "192.168.0.102",
    "192.168.0.102:3000",
    "*.loca.lt",
  ],
};

export default nextConfig;
