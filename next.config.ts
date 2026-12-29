import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

/**
 * Static-friendly Content-Security-Policy (no middleware.ts / per-request nonces):
 * - Keeps static generation intact across App Router routes.
 * - `script-src` allows `'unsafe-inline'` because Next.js emits inline RSC/hydration
 *   scripts on every static route and `src/app/layout.tsx` injects an inline
 *   pre-paint theme-init script to prevent light/dark flash. Adding hashes or nonces
 *   would cause browsers to ignore `'unsafe-inline'` and break static hydration.
 * - `'unsafe-eval'` is included only outside production for Next.js dev/HMR.
 * - `style-src` allows `'unsafe-inline'` for Framer Motion animated styles,
 *   Tailwind/Next.js runtime styles, and inline `style={{}}` props in course and
 *   device components.
 * - `font-src 'self'` matches fonts self-hosted by `next/font/google`.
 * - `frame-src` allows only YouTube and Vimeo origins used by `VideoPlayer`.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isProd ? "" : " ws: wss:"}`,
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  // Production-only HSTS without `preload` so dev HTTP is unaffected and subdomains
  // are not irreversibly pinned. Ignored by browsers over plain HTTP (RFC 6797).
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/test-builds/:path*",
        headers: [
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

export default nextConfig;