import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // `npm run build` writes a static site into `out/`
  trailingSlash: true, // pages become folder/index.html, which any static host serves
  images: { unoptimized: true }, // there is no server to resize images
};

export default nextConfig;
