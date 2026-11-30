import { withContentCollections } from "@content-collections/next";

// GitHub Pages serves a project site from /<repo-name>, so the build needs a
// base path there. Vercel serves from the domain root, so it leaves this empty.
const basePath = process.env.BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: produces plain HTML in ./out for GitHub Pages (also works on Vercel)
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Allow the embedded live-preview origin to load dev assets (Next.js cross-origin dev guard)
  allowedDevOrigins: ["*.e2b.app", "*.arena.ai"],
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
