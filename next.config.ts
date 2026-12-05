import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Une page déjà visitée (ex. fiche produit) est réaffichée depuis le cache du
    // navigateur pendant 5 min au lieu d'être rechargée.
    staleTimes: { dynamic: 300, static: 300 },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'innov-fichier.tadjo.dev',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
