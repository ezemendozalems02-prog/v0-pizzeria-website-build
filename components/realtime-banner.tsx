import Image from 'next/image'
import { cn } from '@/lib/utils'
import { isUnoptimizedSrc } from '@/lib/images'
import { getBannerUrls } from '@/lib/site-data'

interface RealtimeBannerProps {
  bannerKey: string
  fallbackUrl: string
  alt: string
  className?: string
  children?: React.ReactNode
  priority?: boolean
}

// Componente de servidor: la URL sale de la caché del sitio y se actualiza
// cuando el admin guarda un banner, sin abrir un canal Realtime por visitante.
export async function RealtimeBanner({
  bannerKey,
  fallbackUrl,
  alt,
  className,
  children,
  priority = false,
}: RealtimeBannerProps) {
  const imageUrl = (await getBannerUrls())[bannerKey] ?? fallbackUrl

  return (
    <div className={cn('relative w-full overflow-hidden bg-[#2C1810]', className)}>
      <Image
        src={imageUrl}
        alt={alt}
        width={1400}
        height={700}
        sizes="100vw"
        className="w-full h-auto block"
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        quality={85}
        placeholder="empty"
        unoptimized={isUnoptimizedSrc(imageUrl)}
      />

      {children && (
        <div className="absolute inset-0 z-10 flex items-end pb-8 sm:pb-12">
          {children}
        </div>
      )}
    </div>
  )
}
