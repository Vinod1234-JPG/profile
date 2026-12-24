import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The home page is the standalone design in public/home.html.
  // Remove this rewrite to go back to the React home page in src/app/page.tsx.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
