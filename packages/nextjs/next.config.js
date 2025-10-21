/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Configure paths aliases
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    return config;
  },
  // Support for image optimization
  images: {
    domains: ["ipfs.io", "ipfs.infura.io"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // API endpoints and routes configuration
  async rewrites() {
    return [];
  },
};

module.exports = nextConfig;
