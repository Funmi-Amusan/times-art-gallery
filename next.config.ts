import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
    qualities: [75, 80, 85],
  },
  compress: true,
  async redirects() {
    return [
      {
        source: "/catalog",
        destination: "/viewing-room",
        permanent: true,
      },
      {
        source: "/transmit",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/chronicles",
        destination: "/collections",
        permanent: true,
      },
      {
        source: "/furniture",
        destination: "/collections/furniture",
        permanent: true,
      },
      {
        source: "/fabric",
        destination: "/collections/fabric",
        permanent: true,
      },
      {
        source: "/acrylic",
        destination: "/collections/acrylic",
        permanent: true,
      },
      {
        source: "/nature",
        destination: "/collections/nature",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: ".",
  },
};

export default nextConfig;
