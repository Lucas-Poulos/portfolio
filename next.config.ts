import type { NextConfig } from "next";
import { basePath } from "./lib/basePath";

const nextConfig: NextConfig = {
  // Static export: produces a plain HTML/CSS/JS bundle in ./out that GitHub
  // Pages serves from the repository root. With a project site the public
  // URL is https://<user>.github.io/<repo>/, so production builds set
  // basePath and assetPrefix to /portfolio. `next dev` leaves both unset.
  output: "export",

  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),

  // Emit `/projects/slug/index.html` instead of `/projects/slug.html`.
  trailingSlash: true,

  // next/image's default optimizer requires a server. `unoptimized` keeps
  // the <Image> API (fill, sizes, priority, etc.) while emitting a plain
  // <img> tag at build time -- no image server required.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
