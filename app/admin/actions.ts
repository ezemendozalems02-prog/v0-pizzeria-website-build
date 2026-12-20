'use server'

import { updateTag } from 'next/cache'
import { CACHE_TAGS } from '@/lib/cache-tags'
import { createClient } from '@/lib/supabase/server'

/**
 * Publica los cambios de contenido/configuración, que el panel guarda con la
 * sesión del admin (RLS). Exige sesión para que nadie pueda vaciar la caché a
 * propósito y forzar lecturas a Supabase.
 */
export async function publishSiteChange(scope: 'content' | 'config') {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { success: false }

  updateTag(scope === 'content' ? CACHE_TAGS.content : CACHE_TAGS.config)
  return { success: true }
}
