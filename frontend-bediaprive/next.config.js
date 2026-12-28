/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.bediaprive.com",
      },
      {
        protocol: "https",
        hostname: "api-bediaprive.adpedia.in",
      },
      {
        protocol: "https",
        hostname: "backend-bediaprive.adpedia.in",
      },
      {
        protocol: "https",
        hostname: "api.bediapottery.ae",
      },
    ],
  },
};

module.exports = nextConfig;
