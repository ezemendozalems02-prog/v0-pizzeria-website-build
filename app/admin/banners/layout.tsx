import { BannersProvider } from '@/components/banners-provider'

// Realtime solo se abre en esta pantalla del panel, no en todo el sitio.
export default function BannersLayout({ children }: { children: React.ReactNode }) {
  return <BannersProvider>{children}</BannersProvider>
}
