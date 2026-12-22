import type { NextConfig } from "next";

// GitHub Pages publishes to the root of the custom domain smartkorkem-kids.edu.kz.
// Do not use a repository basePath for that domain; keep Vercel unaffected.
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(githubPages ? { output: "export" as const, trailingSlash: true } : {}),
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
