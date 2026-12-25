import type { NextConfig } from "next";

// The site is exported as plain static files (HTML, CSS, JS) into `out/`,
// so it can be served by any web server with no Node process running.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
