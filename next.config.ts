import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (or any static host).
 * NEXT_PUBLIC_BASE_PATH is the sub-path the site is served from, e.g. "/browser"
 * for https://user.github.io/browser/. Leave it unset for local dev or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // `next build` writes a plain static site to out/
  basePath,
  trailingSlash: true, // /about/ → about/index.html, which static hosts serve reliably
  images: { unoptimized: true }, // no image-resizing server on a static host
};

export default nextConfig;
