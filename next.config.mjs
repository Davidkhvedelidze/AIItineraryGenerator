const isDev = process.env.NODE_ENV !== "production";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js dev mode needs 'unsafe-eval' for HMR and source maps.
      // https://tp-em.com is the Travelpayouts ad/monetization script (see layout.tsx).
      // https://www.googletagmanager.com serves the GA4 gtag.js script (see GoogleAnalytics.tsx).
      `script-src 'self' 'unsafe-inline' https://tp-em.com https://www.googletagmanager.com https://elfsightcdn.com https://universe-static.elfsightcdn.com${isDev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      `connect-src 'self' https:${isDev ? " ws: wss:" : ""}`,
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; "),
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // The TypeScript API path is stable with the project's TypeScript 5.x and
    // avoids empty CLI output observed with newer Node.js releases.
    useTypeScriptCli: false,
  },
  images: {
    // Sanity already serves transformed images; bypass the hosting image
    // optimizer so a quota or billing failure cannot hide site imagery.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "pohcdn.com",
      },
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
      },
      {
        protocol: "https",
        hostname: "storage.georgia.travel",
      },
      {
        protocol: "https",
        hostname: "www.civitatis.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
