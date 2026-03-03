'use client'

import { motion } from 'framer-motion'
import {
  TrendingUp,
  Wallet,
  PieChart,
  ArrowUpRight,
  Heart,
  Bell,
  Filter,
  Search,
  Clock,
} from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/app/components/CurrencyProvider'
import { formatMoney, formatMoneyCompact } from '@/app/lib/currency'

const portfolioStats = [
  { name: 'Capital invertido', value: '$45,200', change: '+12%', icon: Wallet },
  { name: 'Retorno promedio', value: '18.4%', change: '+2.1%', icon: TrendingUp },
  { name: 'Cobro este mes', value: '$3,420', change: '+$150', icon: PieChart },
  { name: 'Contratos activos', value: '12', change: '+2', icon: TrendingUp },
] as const

const opportunities = [
  {
    id: 1,
    title: 'Contrato - Pocitos Nuevo',
    location: 'Montevideo',
    price: 8500,
    yield: 21.5,
    risk: 'low',
    type: 'auction',
    endDate: '2d 14h',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    tags: ['Garantía bancaria', 'Inquilino verificado'],
  },
  {
    id: 2,
    title: 'Oficina Centro - Ejido',
    location: 'Montevideo',
    price: 11000,
    yield: 23.8,
    risk: 'medium',
    type: 'fixed',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    tags: ['Empresa solvente', 'Contrato 3 años'],
  },
  {
    id: 3,
    title: 'Usufructo - La Barra',
    location: 'Maldonado',
    price: 85000,
    estimatedReturn: '15-18%',
    risk: 'low',
    type: 'fixed',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    tags: ['Frente al mar', 'Ocupante +70 años'],
  },
] as const

const myInvestments = [
  {
    title: 'Contrato - Pocitos',
    invested: 8500,
    monthlyReturn: 600,
    monthsLeft: 18,
    totalReturn: 10800,
    nextPayment: '5 Mar 2024',
    progress: 45,
  },
  {
    title: 'Contrato - Carrasco',
    invested: 15200,
    monthlyReturn: 850,
    monthsLeft: 24,
    totalReturn: 20400,
    nextPayment: '10 Mar 2024',
    progress: 25,
  },
  {
    title: 'Usufructo - Punta',
    invested: 120000,
    monthlyReturn: null,
    monthsLeft: null,
    totalReturn: 180000,
    nextPayment: 'Al vencimiento',
    progress: 0,
  },
] as const

export default function InversorDashboard() {
  const { currency } = useCurrency()

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="lg:hidden glass sticky top-0 z-40 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white">Inversor</div>
              <div className="text-xs text-gray-500">Mi cartera</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-xl bg-white/5 text-gray-400" type="button">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-xl bg-white/5 text-gray-400" type="button">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Mi Cartera</h1>
            <p className="text-gray-400">Gestiona tus inversiones y descubrí nuevas oportunidades.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/marketplace" className="btn-secondary inline-flex items-center gap-2">
              <Search className="w-5 h-5" />
              Explorar
            </Link>
            <button className="btn-primary inline-flex items-center gap-2" type="button">
              <Wallet className="w-5 h-5" />
              Depositar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {portfolioStats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex items-center gap-1 text-sm text-green-400">
                  <ArrowUpRight className="w-4 h-4" />
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.name}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Mis inversiones activas</h2>
                <Link href="/inversor/cartera" className="text-green-400 text-sm hover:underline">
                  Ver todo
                </Link>
              </div>

              <div className="space-y-4">
                {myInvestments.map((inv, index) => (
                  <div key={index} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{inv.title}</h3>
                        <div className="text-sm text-gray-500">Próximo cobro: {inv.nextPayment}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">${inv.invested.toLocaleString()}</div>
                        <div className="text-sm text-green-400">
                          +{(((inv.totalReturn - inv.invested) / inv.invested) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>

                    {inv.monthlyReturn && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-500">Progreso</span>
                          <span className="text-white">{inv.progress}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
                            style={{ width: `${inv.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 rounded-xl bg-white/5">
                        <div className="text-sm font-bold text-white">${inv.invested.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">Invertido</div>
                      </div>
                      {inv.monthlyReturn ? (
                        <>
                          <div className="p-3 rounded-xl bg-white/5">
                            <div className="text-sm font-bold text-white">${inv.monthlyReturn}</div>
                            <div className="text-xs text-gray-500">Mensual</div>
                          </div>
                          <div className="p-3 rounded-xl bg-white/5">
                            <div className="text-sm font-bold text-white">{inv.monthsLeft}</div>
                            <div className="text-xs text-gray-500">Meses rest.</div>
                          </div>
                        </>
                      ) : (
                        <div className="p-3 rounded-xl bg-white/5 col-span-2">
                          <div className="text-sm font-bold text-white">Retorno al vencimiento</div>
                          <div className="text-xs text-gray-500">Usufructo vitalicio</div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl p-6 mt-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Oportunidades recomendadas</h2>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white" type="button">
                    <Filter className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {opportunities.map((opp) => (
                  <div key={opp.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/30 transition-colors">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-xl bg-cover bg-center flex-shrink-0" style={{ backgroundImage: `url(${opp.image})` }} />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                                opp.type === 'auction' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                              }`}>
                                {opp.type === 'auction' ? 'Subasta' : 'Precio fijo'}
                              </span>
                              <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                                opp.risk === 'low' ? 'bg-green-500/20 text-green-400' :
                                opp.risk === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                Riesgo {opp.risk}
                              </span>
                            </div>
                            <h3 className="font-semibold text-white">{opp.title}</h3>
                            <div className="text-sm text-gray-500">{opp.location}</div>
                          </div>
                          <div className="text-right">
                            {(() => {
                              const displayCurrency = 'estimatedReturn' in opp ? 'USD' : currency
                              return (
                                <div
                                  className="text-xl font-bold text-white tabular-nums whitespace-nowrap"
                                  title={formatMoney(opp.price, displayCurrency)}
                                >
                                  {formatMoneyCompact(opp.price, displayCurrency)}
                                </div>
                              )
                            })()}
                            {'yield' in opp && (opp as any).yield ? (
                              <div className="text-sm text-green-400">+{(opp as any).yield}% anual</div>
                            ) : null}
                            {'estimatedReturn' in opp && (opp as any).estimatedReturn ? (
                              <div className="text-sm text-green-400">~{(opp as any).estimatedReturn}</div>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            {opp.tags.map((tag: string, i: number) => (
                              <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400">
                                {tag}
                              </span>
                            ))}
                          </div>
                          {opp.type === 'auction' && (
                            <div className="flex items-center gap-1 text-sm text-purple-400">
                              <Clock className="w-4 h-4" /> {(opp as any).endDate}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/marketplace"
                className="w-full mt-6 py-4 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-colors text-center block"
              >
                Ver todas las oportunidades
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Acciones rápidas</h3>
              <div className="space-y-3">
                <button className="w-full p-4 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors text-left" type="button">
                  <div className="font-medium">Depositar fondos</div>
                  <div className="text-sm opacity-80">Agregar capital a tu cuenta</div>
                </button>
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white">Retirar ganancias</div>
                  <div className="text-sm text-gray-500">Transferir a tu banco</div>
                </button>
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white">Reinversión automática</div>
                  <div className="text-sm text-gray-500">Configurar estrategia</div>
                </button>
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Resumen del mercado</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Contratos disponibles</span>
                  <span className="text-white font-bold">47</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Retorno promedio</span>
                  <span className="text-green-400 font-bold">19.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Subastas activas</span>
                  <span className="text-purple-400 font-bold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Volumen 24h</span>
                  <span className="text-white font-bold">$284k</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
