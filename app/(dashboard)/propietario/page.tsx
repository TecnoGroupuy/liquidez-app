'use client'

import { motion } from 'framer-motion'
import {
  Home,
  Plus,
  DollarSign,
  Eye,
  Gavel,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

type StatColor = 'blue' | 'green' | 'purple' | 'amber'
const COLOR: Record<StatColor, { bg: string; text: string }> = {
  blue: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
  green: { bg: 'bg-green-500/20', text: 'text-green-400' },
  purple: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
  amber: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
}

const stats: Array<{ name: string; value: string; icon: any; color: StatColor }> = [
  { name: 'Publicaciones activas', value: '3', icon: Home, color: 'blue' },
  { name: 'Contratos vendidos', value: '5', icon: CheckCircle, color: 'green' },
  { name: 'Liquidez obtenida', value: '$28.4k', icon: DollarSign, color: 'purple' },
  { name: 'Ofertas recibidas', value: '12', icon: Gavel, color: 'amber' },
]

const myListings = [
  {
    id: 1,
    title: 'Contrato Alquiler - Malvín',
    type: 'contract',
    status: 'published',
    price: 9200,
    views: 145,
    offers: 3,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    endDate: null as null | string,
  },
  {
    id: 2,
    title: 'Contrato - Buceo',
    type: 'contract',
    status: 'review',
    price: 7800,
    views: 0,
    offers: 0,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
    endDate: null as null | string,
    submitted: '2 horas atrás',
  },
  {
    id: 3,
    title: 'Usufructo - Punta del Este',
    type: 'property',
    status: 'auction',
    price: 125000,
    currentBid: 118000,
    views: 89,
    offers: 5,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    endDate: '2 días 4 horas',
  },
]

const recentOffers = [
  { listing: 'Contrato Alquiler - Malvín', amount: 9000, from: 'Inversor #284', time: '15 min atrás', status: 'new' },
  { listing: 'Contrato Alquiler - Malvín', amount: 8800, from: 'Inversor #156', time: '2 horas atrás', status: 'seen' },
  { listing: 'Usufructo - Punta del Este', amount: 115000, from: 'Inversor #892', time: '5 horas atrás', status: 'seen' },
]

export default function PropietarioDashboard() {
  return (
    <div className="min-h-screen bg-dark-900">
      <div className="lg:hidden glass sticky top-0 z-40 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white">Propietario</div>
              <div className="text-xs text-gray-500">Mi panel</div>
            </div>
          </div>
          <Link href="/propietario/publicar" className="btn-primary px-4 py-2 text-sm">
            <Plus className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="p-6 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Mi Panel</h1>
            <p className="text-gray-400">Gestioná tus contratos y propiedades.</p>
          </div>
          <Link href="/propietario/publicar" className="btn-primary inline-flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Nueva publicación
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, index) => {
            const c = COLOR[stat.color]
            return (
              <motion.div
                key={stat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 ${c.text}`} />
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
              <h2 className="text-xl font-bold text-white mb-6">Mis publicaciones</h2>

              <div className="space-y-4">
                {myListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="flex gap-4">
                      <div
                        className="w-24 h-24 rounded-xl bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url(${listing.image})` }}
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className={`px-2 py-1 rounded-md text-xs font-medium ${
                                  listing.type === 'contract'
                                    ? 'bg-blue-500/20 text-blue-400'
                                    : 'bg-purple-500/20 text-purple-400'
                                }`}
                              >
                                {listing.type === 'contract' ? 'Contrato' : 'Usufructo'}
                              </span>
                              {listing.status === 'published' && (
                                <span className="px-2 py-1 rounded-md text-xs font-medium bg-green-500/20 text-green-400">
                                  Publicada
                                </span>
                              )}
                              {listing.status === 'review' && (
                                <span className="px-2 py-1 rounded-md text-xs font-medium bg-amber-500/20 text-amber-400">
                                  En revisión
                                </span>
                              )}
                              {listing.status === 'auction' && (
                                <span className="px-2 py-1 rounded-md text-xs font-medium bg-purple-500/20 text-purple-400 flex items-center gap-1">
                                  <Gavel className="w-3 h-3" /> Subasta
                                </span>
                              )}
                            </div>
                            <h3 className="font-semibold text-white">{listing.title}</h3>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-white">${listing.price.toLocaleString()}</div>
                            {'currentBid' in listing && (listing as any).currentBid ? (
                              <div className="text-sm text-green-400">
                                Oferta: ${(listing as any).currentBid.toLocaleString()}
                              </div>
                            ) : null}
                          </div>
                        </div>

                        {listing.status === 'review' ? (
                          <div className="flex items-center gap-2 text-amber-400 text-sm">
                            <Clock className="w-4 h-4" />
                            Enviada {(listing as any).submitted} • Normalmente revisamos en 24hs
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="flex gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Eye className="w-4 h-4" /> {listing.views} vistas
                              </span>
                              <span className="flex items-center gap-1">
                                <Gavel className="w-4 h-4" /> {listing.offers} ofertas
                              </span>
                            </div>
                            {listing.endDate && (
                              <div className="text-sm text-purple-400 font-medium">Finaliza: {listing.endDate}</div>
                            )}
                          </div>
                        )}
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
                <Link
                  href="/propietario/publicar"
                  className="w-full p-4 rounded-xl bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="font-medium">Publicar contrato</div>
                    <div className="text-sm opacity-80">Vendé tu derecho de cobro</div>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left" type="button">
                  <div className="font-medium text-white">Ver calendario de pagos</div>
                  <div className="text-sm text-gray-500">Próximos cobros esperados</div>
                </button>
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Ofertas recientes</h3>
              <div className="space-y-4">
                {recentOffers.map((offer, index) => (
                  <div key={index} className="p-3 rounded-xl bg-white/5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-white font-medium">${offer.amount.toLocaleString()}</span>
                      {offer.status === 'new' && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
                    </div>
                    <div className="text-xs text-gray-500 mb-1">{offer.listing}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{offer.from}</span>
                      <span className="text-gray-600">{offer.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-3 text-sm text-blue-400 hover:text-blue-300 transition-colors" type="button">
                Ver todas las ofertas
              </button>
            </div>

            <div className="glass rounded-3xl p-6 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white mb-1">Consejo del día</h4>
                  <p className="text-sm text-gray-400">
                    Las publicaciones con fotos profesionales reciben 3x más ofertas. Considerá contratar un fotógrafo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

