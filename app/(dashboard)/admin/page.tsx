'use client'

import { motion } from 'framer-motion'
import {
  Shield,
  CheckCircle,
  Users,
  TrendingUp,
  AlertCircle,
  FileText,
  Settings,
  Search,
  Filter,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { useState } from 'react'

type StatColor = 'amber' | 'green' | 'blue' | 'purple'

const COLOR_STYLES: Record<StatColor, { bg: string; text: string }> = {
  amber: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
  green: { bg: 'bg-green-500/20', text: 'text-green-400' },
  blue: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
  purple: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
}

const stats: Array<{
  name: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: any
  color: StatColor
}> = [
  {
    name: 'En revisión',
    value: '24',
    change: '+3',
    trend: 'up',
    icon: AlertCircle,
    color: 'amber',
  },
  {
    name: 'Publicadas',
    value: '156',
    change: '+12',
    trend: 'up',
    icon: CheckCircle,
    color: 'green',
  },
  {
    name: 'Usuarios',
    value: '2,847',
    change: '+89',
    trend: 'up',
    icon: Users,
    color: 'blue',
  },
  {
    name: 'Volumen',
    value: '$1.2M',
    change: '+15%',
    trend: 'up',
    icon: TrendingUp,
    color: 'purple',
  },
]

const pendingReviews = [
  {
    id: 1,
    type: 'contract',
    title: 'Contrato - Punta del Este',
    owner: 'María González',
    amount: 12500,
    submitted: '2 horas atrás',
    status: 'pending',
    documents: 3,
    risk: 'low',
  },
  {
    id: 2,
    type: 'property',
    title: 'Usufructo - Pocitos',
    owner: 'Carlos Rodríguez',
    amount: 85000,
    submitted: '5 horas atrás',
    status: 'pending',
    documents: 5,
    risk: 'medium',
  },
  {
    id: 3,
    type: 'contract',
    title: 'Contrato - Carrasco',
    owner: 'Ana Martínez',
    amount: 15200,
    submitted: '1 día atrás',
    status: 'flagged',
    documents: 2,
    risk: 'high',
    flagReason: 'Documentación incompleta',
  },
] as const

const recentActivity = [
  {
    action: 'Publicación aprobada',
    item: 'Contrato - Malvín',
    time: '10 min atrás',
    type: 'success',
  },
  { action: 'Nuevo registro', item: 'Usuario #2847', time: '25 min atrás', type: 'info' },
  { action: 'Oferta rechazada', item: 'Subasta #452', time: '1 hora atrás', type: 'warning' },
  {
    action: 'Transacción completada',
    item: '$8,500 USD',
    time: '2 horas atrás',
    type: 'success',
  },
] as const

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState('overview')

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="lg:hidden glass sticky top-0 z-40 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white">Admin</div>
              <div className="text-xs text-gray-500">Panel de control</div>
            </div>
          </div>
          <button className="p-2 text-gray-400" type="button">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="p-6 lg:p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Panel de Administración</h1>
          <p className="text-gray-400">
            Gestiona publicaciones, usuarios y configuración de la plataforma.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, index) => {
            const s = COLOR_STYLES[stat.color]
            return (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${s.text}`} />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.name}</div>
              </motion.div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-400" />
                  Pendientes de revisión
                </h2>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white" type="button">
                    <Filter className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white" type="button">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {pendingReviews.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border ${
                      item.status === 'flagged'
                        ? 'bg-red-500/5 border-red-500/20'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`px-2 py-1 rounded-md text-xs font-medium ${
                              item.type === 'contract'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-purple-500/20 text-purple-400'
                            }`}
                          >
                            {item.type === 'contract' ? 'Contrato' : 'Usufructo'}
                          </span>
                          {item.status === 'flagged' && (
                            <span className="px-2 py-1 rounded-md text-xs font-medium bg-red-500/20 text-red-400">
                              Revisar
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-white">{item.title}</h3>
                        <p className="text-sm text-gray-500">Por: {item.owner}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-white">${item.amount.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{item.submitted}</div>
                      </div>
                    </div>

                    {'flagReason' in item && item.flagReason ? (
                      <div className="mb-3 p-3 rounded-lg bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {item.flagReason}
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" /> {item.documents} docs
                        </span>
                        <span
                          className={`px-2 py-1 rounded-md text-xs ${
                            item.risk === 'low'
                              ? 'bg-green-500/20 text-green-400'
                              : item.risk === 'medium'
                                ? 'bg-amber-500/20 text-amber-400'
                                : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          Riesgo {item.risk}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors text-sm font-medium" type="button">
                          Aprobar
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors text-sm font-medium" type="button">
                          Rechazar
                        </button>
                        <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white" type="button">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Acciones rápidas</h3>
              <div className="space-y-3">
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white mb-1">Configurar tasas</div>
                  <div className="text-sm text-gray-500">Ajustar rangos de descuento permitidos</div>
                </button>
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white mb-1">Gestión de usuarios</div>
                  <div className="text-sm text-gray-500">Verificar KYC y permisos</div>
                </button>
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white mb-1">Reportes</div>
                  <div className="text-sm text-gray-500">Descargar métricas del mes</div>
                </button>
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Actividad reciente</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'success'
                          ? 'bg-green-500'
                          : activity.type === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-blue-500'
                      }`}
                    />
                    <div className="flex-1">
                      <div className="text-sm text-white">{activity.action}</div>
                      <div className="text-sm text-gray-500">{activity.item}</div>
                      <div className="text-xs text-gray-600 mt-1">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

