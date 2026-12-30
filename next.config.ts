import type { NextConfig } from "next";

const staticExport = Boolean(
  process.env.STATIC_EXPORT || process.env.GITHUB_ACTIONS || process.env.CF_PAGES || process.env.VERCEL,
);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const } : {}),
  pageExtensions: staticExport ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  basePath,
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
