import { BLOB_HOST_SUFFIX, SUPABASE_HOST, SUPABASE_STORAGE_PATH } from './image-hosts.mjs'

/**
 * Indica si next/image debe servir `src` sin optimizar. El admin puede pegar
 * URLs de cualquier dominio y next/image falla con hosts no configurados, así
 * que solo se optimizan los archivos locales, Vercel Blob y Supabase Storage.
 */
export function isUnoptimizedSrc(src: string | null | undefined): boolean {
  if (!src) return true
  if (src.startsWith('/') && !src.startsWith('//')) return src.includes('?')
  try {
    const { protocol, hostname, pathname, search } = new URL(src)
    if (protocol === 'https:' && hostname.endsWith(BLOB_HOST_SUFFIX)) return false
    if (hostname === SUPABASE_HOST && pathname.startsWith(SUPABASE_STORAGE_PATH)) return search !== ''
    return true
  } catch {
    return true
  }
}
