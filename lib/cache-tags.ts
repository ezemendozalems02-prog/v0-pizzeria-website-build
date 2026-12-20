/**
 * Tags de la caché de datos públicos. Toda escritura que modifique una de estas
 * tablas debe llamar a `updateTag` con el tag correspondiente (server actions de
 * app/admin); si no, el cambio tarda en verse hasta REVALIDATE_SECONDS.
 */
export const CACHE_TAGS = {
  products: "site:products",
  categories: "site:categories",
  content: "site:content",
  config: "site:config",
  banners: "site:banners",
} as const

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS]
