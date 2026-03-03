'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  Bell,
  Circle,
  FileText,
  Gavel,
  LayoutDashboard,
  PieChart,
  PlusSquare,
  Search,
  Settings,
  Shield,
  Users,
  Wallet,
} from 'lucide-react'

interface NavItem {
  name: string
  href: string
  icon: IconId
}

interface DashboardNavProps {
  role: 'admin' | 'propietario' | 'inversor'
  items: NavItem[]
}

type IconId =
  | 'layoutDashboard'
  | 'shield'
  | 'fileText'
  | 'users'
  | 'barChart3'
  | 'settings'
  | 'plusSquare'
  | 'gavel'
  | 'pieChart'
  | 'search'
  | 'wallet'
  | 'bell'

const iconMap: Record<IconId, LucideIcon> = {
  layoutDashboard: LayoutDashboard,
  shield: Shield,
  fileText: FileText,
  users: Users,
  barChart3: BarChart3,
  settings: Settings,
  plusSquare: PlusSquare,
  gavel: Gavel,
  pieChart: PieChart,
  search: Search,
  wallet: Wallet,
  bell: Bell,
}

export default function DashboardNav({ role, items }: DashboardNavProps) {
  const pathname = usePathname()

  const roleColors = {
    admin: 'from-purple-500 to-purple-600',
    propietario: 'from-blue-500 to-blue-600',
    inversor: 'from-green-500 to-green-600',
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-dark-800 border-r border-white/5 hidden lg:block">
      <div className="p-6">
        <Link href={`/${role}`} className="flex items-center gap-3 mb-10">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleColors[role]} flex items-center justify-center`}
          >
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <div>
            <span className="text-xl font-bold text-white">Liquidez</span>
            <div className="text-xs text-gray-500 capitalize">{role}</div>
          </div>
        </Link>

        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href
            const Icon = iconMap[item.icon] ?? Circle
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-8 bg-primary-500 rounded-r-full"
                  />
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
            JD
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">Juan Doe</div>
            <div className="text-xs text-gray-500">juan@email.com</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
