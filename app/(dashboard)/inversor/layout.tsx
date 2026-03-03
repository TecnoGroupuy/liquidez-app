import type { Metadata } from 'next'
import DashboardNav from '@/app/components/DashboardNav'

export const metadata: Metadata = {
  title: 'Inversor | Liquidez',
  description: 'Panel de inversor',
}

const navItems = [
  { name: 'Dashboard', href: '/inversor', icon: 'layoutDashboard' as const },
  { name: 'Cartera', href: '/inversor/cartera', icon: 'pieChart' as const },
  { name: 'Explorar', href: '/marketplace', icon: 'search' as const },
  { name: 'Movimientos', href: '/inversor/movimientos', icon: 'wallet' as const },
  { name: 'Alertas', href: '/inversor/alertas', icon: 'bell' as const },
  { name: 'Configuración', href: '/inversor/configuracion', icon: 'settings' as const },
]

export default function InversorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-dark-900">
      <DashboardNav role="inversor" items={navItems} />
      <main className="flex-1 lg:ml-64">{children}</main>
    </div>
  )
}

