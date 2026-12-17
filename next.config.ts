import type { NextConfig } from "next";

const githubPagesPath = "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: githubPagesPath,
  assetPrefix: githubPagesPath ? `${githubPagesPath}/` : undefined,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: "security",
  },
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
