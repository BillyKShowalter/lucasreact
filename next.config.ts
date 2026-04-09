import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allowed preview hosts for the Next dev server (useful for device/network previews).
  // Keep any existing hosts and add common local variants so localhost previews work.
  allowedDevOrigins: [
    'http://192.168.6.81', // existing preview host (your network preview)
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;