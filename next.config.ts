import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Optimize for production
  poweredByHeader: false,
  // Support Three.js and WebXR
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei", "@react-three/xr"],
  // Image optimization
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;
