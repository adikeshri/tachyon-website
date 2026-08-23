import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ hostname: "avatars.githubusercontent.com" }],
  },
  async rewrites() {
    return [
      { source: "/docs/:path*.md", destination: "/llms.mdx/docs/:path*" },
      { source: "/api/:path*.md", destination: "/llms.mdx/api/:path*" },
      { source: "/compare/:path*.md", destination: "/llms.mdx/compare/:path*" },
      { source: "/alternatives/:path*.md", destination: "/llms.mdx/alternatives/:path*" },
      { source: "/blog/:path*.md", destination: "/llms.mdx/blog/:path*" },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
