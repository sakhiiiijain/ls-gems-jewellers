import type { NextConfig } from "next";
import { widths } from "./src/lib/image-widths.mjs";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: widths.slice(0, 2),
    deviceSizes: widths.slice(2),
    qualities: [70, 75, 80],
  },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
