"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Calendar, TrendingUp, Gavel, ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "../components/CurrencyProvider";
import { formatMoney, formatMoneyCompact } from "../lib/currency";

const deals = [
  {
    id: 1,
    type: "contract",
    title: "Contrato Alquiler - Pocitos",
    location: "Montevideo, Uruguay",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    price: 8500,
    monthly: 600,
    months: 18,
    yield: 21.5,
    status: "auction",
    endDate: "2d 14h",
    tags: ["Garantía bancaria", "Inquilino verificado"],
  },
  {
    id: 2,
    type: "property",
    title: "Casa con usufructo - La Barra",
    location: "Maldonado, Uruguay",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    price: 85000,
    monthly: null,
    months: null,
    yield: null,
    status: "fixed",
    usufruct: "Vitalicio",
    tags: ["Frente al mar", "Ocupante +70 años"],
  },
  {
    id: 3,
    type: "contract",
    title: "Oficina Centro - Ejido",
    location: "Montevideo, Uruguay",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    price: 11000,
    monthly: 1200,
    months: 12,
    yield: 23.8,
    status: "auction",
    endDate: "5d 8h",
    tags: ["Empresa solvente", "Contrato 3 años"],
  },
];

export default function FeaturedDeals() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { currency } = useCurrency();

  return (
    <section id="deals" className="py-32 relative" ref={ref}>
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}}>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Oportunidades <span className="text-gradient">destacadas</span>
              </h2>
              <p className="text-xl text-gray-400">
                Contratos verificados y propiedades seleccionadas para vos.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
            >
              <Link
                href="/marketplace"
                className="flex items-center gap-2 text-primary-400 font-semibold hover:gap-3 transition-all"
              >
                Ver marketplace completo <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal, index) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onMouseEnter={() => setHoveredId(deal.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative"
              >
                <div className="glass rounded-3xl overflow-hidden card-hover h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${deal.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />

                    <div className="absolute top-4 left-4 flex gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          deal.type === "contract"
                            ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                            : "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                        }`}
                      >
                        {deal.type === "contract" ? "Contrato" : "Usufructo"}
                      </span>
                      {deal.status === "auction" && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                          <Gavel className="w-3 h-3" /> Subasta
                        </span>
                      )}
                    </div>

                    <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-900/50 backdrop-blur flex items-center justify-center text-white/60 hover:text-red-500 hover:bg-dark-900 transition-all">
                      <Heart className="w-5 h-5" />
                    </button>

                    {deal.status === "auction" && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="glass rounded-xl px-4 py-2 flex items-center justify-between">
                          <span className="text-sm text-gray-400">Finaliza en</span>
                          <span className="font-mono font-bold text-white">{deal.endDate}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                          {deal.title}
                        </h3>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <MapPin className="w-4 h-4" /> {deal.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {deal.tags.map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6 mt-auto">
                      <div className="text-center p-3 rounded-xl bg-white/5">
                        <div
                          className="font-bold text-white leading-tight tabular-nums whitespace-nowrap text-[clamp(0.9rem,2.5vw,1.125rem)]"
                          title={formatMoney(deal.price, deal.type === "property" ? "USD" : currency)}
                        >
                          {formatMoneyCompact(deal.price, deal.type === "property" ? "USD" : currency)}
                        </div>
                        <div className="text-xs text-gray-500">Precio hoy</div>
                      </div>
                      {deal.monthly ? (
                        <>
                          <div className="text-center p-3 rounded-xl bg-white/5">
                            <div
                              className="font-bold text-white leading-tight tabular-nums whitespace-nowrap text-[clamp(0.9rem,2.5vw,1.125rem)]"
                              title={formatMoney(deal.monthly, currency)}
                            >
                              {formatMoneyCompact(deal.monthly, currency)}
                            </div>
                            <div className="text-xs text-gray-500">Mensual</div>
                          </div>
                          <div className="text-center p-3 rounded-xl bg-green-500/10">
                            <div className="text-lg font-bold text-green-400">{deal.yield}%</div>
                            <div className="text-xs text-gray-500">Retorno</div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-center p-3 rounded-xl bg-white/5">
                            <div className="text-lg font-bold text-white">{(deal as any).usufruct}</div>
                            <div className="text-xs text-gray-500">Usufructo</div>
                          </div>
                          <div className="text-center p-3 rounded-xl bg-purple-500/10">
                            <div className="text-lg font-bold text-purple-400">Propiedad</div>
                            <div className="text-xs text-gray-500">Tipo</div>
                          </div>
                        </>
                      )}
                    </div>

                    <Link href="/marketplace" className="w-full btn-primary py-3 text-sm text-center">
                      {deal.status === "auction" ? "Participar en subasta" : "Comprar ahora"}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
