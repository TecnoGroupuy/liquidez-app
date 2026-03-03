import type { Metadata } from 'next'
import DashboardNav from '@/app/components/DashboardNav'

export const metadata: Metadata = {
  title: 'Propietario | Liquidez',
  description: 'Panel de propietario',
}

const navItems = [
  { name: 'Dashboard', href: '/propietario', icon: 'layoutDashboard' as const },
  { name: 'Publicar', href: '/propietario/publicar', icon: 'plusSquare' as const },
  { name: 'Publicaciones', href: '/propietario/publicaciones', icon: 'fileText' as const },
  { name: 'Ofertas', href: '/propietario/ofertas', icon: 'gavel' as const },
  { name: 'Configuración', href: '/propietario/configuracion', icon: 'settings' as const },
]

export default function PropietarioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-dark-900">
      <DashboardNav role="propietario" items={navItems} />
      <main className="flex-1 lg:ml-64">{children}</main>
    </div>
  )
}

