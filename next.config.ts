import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    domains: ["i.pravatar.cc", "gw.alipayobjects.com"],
  },
  reactStrictMode: true,
};

export default nextConfig;
