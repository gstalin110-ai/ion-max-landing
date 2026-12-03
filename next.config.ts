import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: false,
  allowedDevOrigins: ['localhost', '127.0.0.1'],
  experimental: {
    scrollRestoration: true,
    agentUpgrade: 'security',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  async redirects() {
    return [
      // Las políticas viven en la app; el dominio raíz las redirige
      { source: '/politicas', destination: 'https://app.ionmaxultimate.com/politicas', permanent: true },
      { source: '/politicas/:path*', destination: 'https://app.ionmaxultimate.com/politicas/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
