'use server'

import { updateTag } from 'next/cache'
import { CACHE_TAGS } from '@/lib/cache-tags'
import { createAdminClient } from '@/lib/supabase/admin'

export async function saveBannerUrl(id: string, imageUrl: string) {
  try {
    if (!id) return { success: false, error: 'ID requerido' }
    if (!imageUrl?.trim()) return { success: false, error: 'URL de imagen requerida' }

    const supabase = createAdminClient()

    const { data, error } = await supabase
      .from('banners')
      .update({
        image_url: imageUrl.trim(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select('id, image_url')
      .single()

    if (error) {
      console.error('[saveBannerUrl] Supabase error:', error)
      throw error
    }

    updateTag(CACHE_TAGS.banners)

    return { success: true, data }
  } catch (err: any) {
    console.error('[saveBannerUrl] Exception:', err)
    return { success: false, error: err.message ?? 'Error al guardar el banner' }
  }
}
