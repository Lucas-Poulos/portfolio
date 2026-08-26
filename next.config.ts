import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: produces a plain HTML/CSS/JS bundle in ./out that can be
  // served from any static host (Cloudflare Pages, GitHub Pages, S3, etc.)
  // with no Node.js server and no ongoing hosting cost.
  output: "export",

  // Emit `/projects/slug/index.html` instead of `/projects/slug.html`, which
  // is the layout Cloudflare Pages (and most static hosts) expect.
  trailingSlash: true,

  // next/image's default optimizer requires a server. `unoptimized` keeps
  // the <Image> API (fill, sizes, priority, etc.) while emitting a plain
  // <img> tag at build time -- no image server required.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
