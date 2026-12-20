"use client"

import { createContext, useContext, useMemo, type ReactNode } from "react"
import type { SiteConfig } from "./site-types"

/**
 * Configuración del sitio para componentes de cliente. Llega desde el servidor
 * ya cacheada (ver lib/site-data.ts): este provider no consulta Supabase.
 */
const StoreContext = createContext<{ config: SiteConfig } | undefined>(undefined)

export function StoreProvider({ config, children }: { config: SiteConfig; children: ReactNode }) {
  const value = useMemo(() => ({ config }), [config])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error("useStore must be used within StoreProvider")
  }
  return context
}
