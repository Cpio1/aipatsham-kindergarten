import type { NextConfig } from "next";

// GitHub Pages uses a static export under /aipatsham-kindergarten.
// Regular builds (including Vercel) keep the existing Next.js behavior.
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(githubPages ? { output: "export" as const, basePath: "/aipatsham-kindergarten", trailingSlash: true } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: githubPages,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
