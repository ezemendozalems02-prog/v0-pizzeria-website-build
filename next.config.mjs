import { BLOB_HOST_SUFFIX, SUPABASE_HOST, SUPABASE_STORAGE_PATH } from './lib/image-hosts.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: `*${BLOB_HOST_SUFFIX}` },
      ...(SUPABASE_HOST
        ? [{ hostname: SUPABASE_HOST, pathname: `${SUPABASE_STORAGE_PATH}**`, search: '' }]
        : []),
    ],
    qualities: [75, 85],
    // Menos variantes = menos descargas del original y menos transformaciones.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256, 384],
    // Cada subida genera una URL nueva, así que se pueden guardar por 31 días.
    minimumCacheTTL: 2678400,
  },
}

export default nextConfig
