// Hosts cuyas imágenes pasan por el optimizador de Next (WebP + tamaño justo).
// Lo comparten next.config.mjs y lib/images.ts para que no se desincronicen.

function supabaseHost() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').hostname
  } catch {
    return null
  }
}

export const BLOB_HOST_SUFFIX = '.public.blob.vercel-storage.com'
export const SUPABASE_HOST = supabaseHost()
export const SUPABASE_STORAGE_PATH = '/storage/v1/object/public/'
