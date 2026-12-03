import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "warframe-worldstate-parser",
  ],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
