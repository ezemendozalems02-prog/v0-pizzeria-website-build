import { unstable_cache } from "next/cache"
import { createClient } from "@supabase/supabase-js"
import { CACHE_TAGS, type CacheTag } from "./cache-tags"
import {
  CONFIG_COLUMNS,
  CONTENT_COLUMNS,
  defaultCategories,
  defaultConfig,
  defaultContent,
  mapConfig,
  mapContent,
  type SiteConfig,
  type SiteContent,
  type StoreCategory,
  type StoreProduct,
} from "./site-types"

/**
 * Lectura de los datos públicos del sitio. SOLO desde el servidor.
 *
 * Los visitantes nunca consultan Supabase: las páginas se generan con estos
 * datos y se sirven desde la caché de Next/Vercel. Cada lectura se guarda con
 * un tag y el panel de admin invalida solo el tag afectado (ver cache-tags.ts),
 * así que un cambio desde el panel se publica al instante.
 *
 * REVALIDATE_SECONDS es solo una red de seguridad para ediciones hechas
 * directamente en el dashboard de Supabase, que no pasan por el panel.
 */
const REVALIDATE_SECONDS = 900

/** Vida de una página generada con valores por defecto (build local sin Supabase). */
const FALLBACK_REVALIDATE_SECONDS = 60

/**
 * Los valores por defecto solo se admiten al compilar sin Supabase configurado y
 * fuera de producción. En cualquier otro caso un error de lectura hace fallar el
 * build: Vercel mantiene online el deployment anterior en vez de publicar datos
 * que no son los reales.
 */
const ALLOW_DEFAULTS =
  process.env.NEXT_PHASE === "phase-production-build" &&
  process.env.VERCEL_ENV !== "production" &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL

// Cliente anónimo y sin cookies: respeta RLS y permite páginas estáticas.
function publicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

type QueryResult = { data: any; error: { message: string } | null }

function unwrap({ data, error }: QueryResult): any {
  if (error) throw new Error(`[site-data] ${error.message}`)
  if (data === null) throw new Error("[site-data] Supabase no devolvió la fila esperada")
  return data
}

const shortLivedFallback = unstable_cache(async () => true, ["site-data-fallback"], {
  revalidate: FALLBACK_REVALIDATE_SECONDS,
})

function cachedRead<T>(tag: CacheTag, read: () => Promise<T>, fallback: T) {
  const cached = unstable_cache(read, ["site-data", tag], {
    tags: [tag],
    revalidate: REVALIDATE_SECONDS,
  })
  return async (): Promise<T> => {
    try {
      return await cached()
    } catch (error) {
      // En runtime se propaga a propósito: Next conserva la última página buena
      // en lugar de reemplazarla por un catálogo vacío.
      if (!ALLOW_DEFAULTS) throw error
      console.error(`[site-data] ${tag}: usando valores por defecto en el build.`, error)
      await shortLivedFallback()
      return fallback
    }
  }
}

export const getProducts = cachedRead<StoreProduct[]>(
  CACHE_TAGS.products,
  async () => {
    const rows: any[] = unwrap(
      await publicClient()
        .from("products")
        .select("id, name, price, description, category_id, image")
        .eq("active", true)
        .order("order_index", { ascending: true })
    )
    return rows.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      description: p.description,
      category: p.category_id ?? "",
      image: p.image,
    }))
  },
  []
)

export const getCategories = cachedRead<StoreCategory[]>(
  CACHE_TAGS.categories,
  async () =>
    unwrap(
      await publicClient()
        .from("categories")
        .select("id, slug, label")
        .order("label", { ascending: true })
    ),
  defaultCategories
)

export const getSiteContent = cachedRead<SiteContent>(
  CACHE_TAGS.content,
  async () => {
    const row = unwrap(
      await publicClient().from("site_content").select(CONTENT_COLUMNS).eq("id", "home").maybeSingle()
    )
    return mapContent(row)
  },
  defaultContent
)

export const getSiteConfig = cachedRead<SiteConfig>(
  CACHE_TAGS.config,
  async () => {
    const row = unwrap(
      await publicClient().from("site_config").select(CONFIG_COLUMNS).eq("id", "main").maybeSingle()
    )
    return mapConfig(row)
  },
  defaultConfig
)

/** URL de imagen de cada banner, indexada por `key`. */
export const getBannerUrls = cachedRead<Record<string, string>>(
  CACHE_TAGS.banners,
  async () => {
    const rows: { key: string; image_url: string | null }[] = unwrap(
      await publicClient().from("banners").select("key, image_url")
    )
    return Object.fromEntries(
      rows.filter((b) => b.image_url).map((b) => [b.key, b.image_url as string])
    )
  },
  {}
)
