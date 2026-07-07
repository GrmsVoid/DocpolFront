import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Servidor autocontenido para Docker/Railway (respeta $PORT, imagen mínima).
  output: 'standalone',
  // El lint corre como paso propio en CI (`npm run lint`), no dentro del build.
  eslint: { ignoreDuringBuilds: true },
  // El cliente de la API se genera desde el OpenAPI del backend (ADR-005).
  // En dev, las llamadas van a API_URL (http://localhost:3000).
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000',
  },
};

export default nextConfig;
