import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Proxy same-origin `/api/*` calls to the backend, so the browser needs no CORS.
    // Set API_BASE_URL (origin only, without /api) to point at another backend.
    const apiBaseUrl = (process.env.API_BASE_URL || "https://api.irvaa.in").replace(/\/+$/, "");
    return [{ source: "/api/:path*", destination: `${apiBaseUrl}/api/:path*` }];
  },
  async redirects() {
    // "Features" was renamed to "Our Service"; keep old links working.
    // Sign-in and registration live in the seller app.
    return [
      { source: "/features", destination: "/services", permanent: true },
      { source: "/login", destination: "https://seller.irvaa.in/sign-in", permanent: false },
      { source: "/register", destination: "https://seller.irvaa.in/sign-up", permanent: false },
    ];
  },
};

export default nextConfig;
