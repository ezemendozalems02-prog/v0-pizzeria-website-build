import { DeliveryCatalog } from "@/components/delivery-catalog"
import { RealtimeBanner } from "@/components/realtime-banner"
import { getCategories, getProducts } from "@/lib/site-data"

export const metadata = {
  title: "Pedido Delivery | Totore",
  description: "Pedí tu pizza Totore favorita y enviá tu pedido por WhatsApp de forma simple.",
}

export default async function DeliveryPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <>
      {/* Hero Section */}
      <RealtimeBanner
        bannerKey="pedido-delivery"
        fallbackUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/banner%20delivery%20%283%29-YIekcMePw6CwWhgh1SfnNmJ4vYKMdk.jpg"
        alt="Delivery - TOTORE"
        className="w-full"
        priority
      />

      {/* Catalog Section */}
      <DeliveryCatalog products={products} storeCategories={categories} />
    </>
  )
}
