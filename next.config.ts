import type { NextConfig } from "next";

const githubPagesPath = process.env.GITHUB_ACTIONS ? "/personal-website" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: githubPagesPath,
  assetPrefix: githubPagesPath ? `${githubPagesPath}/` : undefined,
  images: {
    unoptimized: true,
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
