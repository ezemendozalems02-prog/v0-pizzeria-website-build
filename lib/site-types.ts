// Tipos y valores por defecto del sitio público. Sin dependencias: se puede
// importar tanto desde componentes de servidor como de cliente.

export interface StoreProduct {
  id: string
  name: string
  price: number
  description: string
  category: string
  image: string
}

export interface StoreCategory {
  id: string
  slug: string
  label: string
}

export interface SiteContent {
  heroTitle: string
  heroSubtitle: string
  heroBadge: string
  experienceTitle: string
  experienceCards: { icon: string; title: string; description: string }[]
  uniqueTitle: string
  visitTitle: string
}

export interface SiteConfig {
  whatsapp: string
  address: string
  hours: string
  instagram: string
  footerText: string
  mapEmbedUrl: string
  shippingCost: number
}

export const defaultCategories: StoreCategory[] = [
  { id: "efb0f5e5-c9c3-4273-84fc-b8e2ed0529a5", slug: "pizzas", label: "Pizzas" },
  { id: "4208fb61-6dea-486c-bfe7-5376e8812c84", slug: "bebidas", label: "Bebidas" },
]

export const defaultContent: SiteContent = {
  heroTitle: "Pizza napolitana con identidad propia",
  heroSubtitle: "Pedí tu favorita o vení a buscarla. Totore es pizza, barrio y buena comida.",
  heroBadge: "Delivery desde las 20",
  experienceTitle: "Un lugar para cada momento",
  experienceCards: [
    {
      icon: "pizza",
      title: "Pizza Artesanal",
      description: "Pizza napolitana hecha con ingredientes de calidad y fermentación cuidada.",
    },
    {
      icon: "delivery",
      title: "Delivery Simple",
      description: "Pedí directo desde la web y mandá el pedido por WhatsApp en segundos.",
    },
    {
      icon: "share",
      title: "Para Compartir",
      description: "Pizza, cerveza y buena compañía. El combo perfecto.",
    },
  ],
  uniqueTitle: "Lo que nos hace únicos",
  visitTitle: "Vení a visitarnos",
}

export const defaultConfig: SiteConfig = {
  whatsapp: "+5491234567890",
  address: "Balbín 2916, El Palomar, Buenos Aires",
  hours: "Lun-Dom 20:00-00:00",
  instagram: "https://www.instagram.com/totorepizza/",
  footerText: "Pizza estilo italiana en Ciudad Jardín",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.7627!2d-58.5939368!3d-34.6019617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb85232ffb9d7%3A0xd6df09dedb7a8f01!2sAv.+Dr.+Ricardo+Balb%C3%ADn+2916%2C+B1684+El+Palomar%2C+Provincia+de+Buenos+Aires!5e0!3m2!1ses!2sar!4v1746000000000",
  shippingCost: 1000,
}

// ─── Columnas y mapeo DB → app ───────────────────────────────────────────────

export const CONFIG_COLUMNS =
  "whatsapp, address, hours, instagram, footer_text, map_embed_url, shipping_cost"

export const CONTENT_COLUMNS =
  "hero_title, hero_subtitle, hero_badge, experience_title, experience_cards, unique_title, visit_title"

export function mapConfig(row: any): SiteConfig {
  return {
    whatsapp: row.whatsapp ?? "",
    address: row.address ?? "",
    hours: row.hours ?? "",
    instagram: row.instagram ?? "",
    footerText: row.footer_text ?? "",
    mapEmbedUrl: row.map_embed_url ?? "",
    shippingCost: Number(row.shipping_cost) || 0,
  }
}

export function mapContent(row: any): SiteContent {
  return {
    heroTitle: row.hero_title ?? "",
    heroSubtitle: row.hero_subtitle ?? "",
    heroBadge: row.hero_badge ?? "",
    experienceTitle: row.experience_title ?? "",
    experienceCards: row.experience_cards ?? [],
    uniqueTitle: row.unique_title ?? "",
    visitTitle: row.visit_title ?? "",
  }
}
