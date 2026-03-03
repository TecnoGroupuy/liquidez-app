import type { Metadata } from 'next'
import DashboardNav from '@/app/components/DashboardNav'

export const metadata: Metadata = {
  title: 'Admin | Liquidez',
  description: 'Panel de administración',
}

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: 'layoutDashboard' as const },
  { name: 'Moderación', href: '/admin/moderacion', icon: 'shield' as const },
  { name: 'Publicaciones', href: '/admin/publicaciones', icon: 'fileText' as const },
  { name: 'Usuarios', href: '/admin/usuarios', icon: 'users' as const },
  { name: 'Analíticas', href: '/admin/analiticas', icon: 'barChart3' as const },
  { name: 'Configuración', href: '/admin/configuracion', icon: 'settings' as const },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-dark-900">
      <DashboardNav role="admin" items={navItems} />
      <main className="flex-1 lg:ml-64">{children}</main>
    </div>
  )
}

