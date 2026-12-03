/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Auralis eval is a standalone HTML document (own <head>, CDN Tailwind +
  // GSAP, inline scripts), so it lives in /public and is served verbatim at the
  // /interactive-website slug instead of being ported to a React page.
  async rewrites() {
    return [
      { source: "/interactive-website", destination: "/interactive-website.html" },
    ];
  },
  // These are test fixtures that mimic real sites (banks, payments, airlines).
  // Keep every page out of search indexes so crawlers never treat them as
  // phishing pages.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
