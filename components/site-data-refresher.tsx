'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart-context'

const STALE_ON_FOCUS_MS = 5 * 60 * 1000
const STALE_ON_CART_OPEN_MS = 60 * 1000

/**
 * Reemplaza a Realtime en el sitio público. Vuelve a pedir la página (a la caché
 * de Next, no a Supabase) al regresar a una pestaña que quedó abierta y al abrir
 * el carrito, para que precios y costo de envío estén al día al hacer el pedido.
 */
export function SiteDataRefresher() {
  const router = useRouter()
  const pathname = usePathname()
  const { isCartOpen } = useCart()
  const lastRefresh = useRef(0)
  const isPublicPage = !pathname.startsWith('/admin') && !pathname.startsWith('/encuestas')

  useEffect(() => {
    lastRefresh.current = Date.now()
  }, [])

  useEffect(() => {
    if (!isPublicPage) return

    const refreshIfOlderThan = (maxAge: number) => {
      if (Date.now() - lastRefresh.current < maxAge) return
      lastRefresh.current = Date.now()
      router.refresh()
    }

    if (isCartOpen) refreshIfOlderThan(STALE_ON_CART_OPEN_MS)

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') refreshIfOlderThan(STALE_ON_FOCUS_MS)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [isPublicPage, isCartOpen, router])

  return null
}
