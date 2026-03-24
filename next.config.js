// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    SITE_URL: process.env.SITE_URL || "",
    API_URL: process.env.API_URL || "",
    AB_TESTING_ENABLED: process.env.AB_TESTING_ENABLED || "false",
    ENVIRONMENT: process.env.ENVIRONMENT || "development",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.antikode.dev",
        port: "",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
        port: "",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "**.cloudfront.net",
        port: "",
        pathname: "**",
      },
    ],
    formats: ["image/webp"],
    minimumCacheTTL: 60,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
