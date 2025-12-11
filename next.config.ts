import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'laravel-recpiesapi-production-c64b.up.railway.app',
        pathname: '**/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '**/**',
      },
    ],
  },
};

export default nextConfig;
