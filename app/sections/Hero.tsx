"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Shield, Clock } from "lucide-react";
import Link from "next/link";
import { useCurrency } from "../components/CurrencyProvider";
import { formatMoneyCompact } from "../lib/currency";

export default function Hero() {
  const { currency } = useCurrency();

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-dark-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-4000" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />

      <div className="relative z-10 w-full section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                </span>
                Nuevas oportunidades disponibles
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
              >
                Obtené <span className="text-gradient">liquidez hoy</span>.
                <br />
                Invertí con <span className="text-gradient">retorno real</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed"
              >
                La primera plataforma de inversión inmobiliaria que conecta propietarios con inversores. Sin bancos,
                sin papeleo, sin esperas.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <button
                  type="button"
                  className="btn-primary group flex items-center justify-center gap-2"
                  onClick={() => scrollToId("deals")}
                >
                  Explorar oportunidades
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  className="btn-secondary flex items-center justify-center gap-2"
                  onClick={() => scrollToId("how-it-works")}
                >
                  <Play className="w-5 h-5" />
                  Ver cómo funciona
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-8"
              >
                {[
                  { icon: Shield, label: "100% Seguro", desc: "Garantías reales" },
                  { icon: TrendingUp, label: "Hasta 25%", desc: "Retorno anual" },
                  { icon: Clock, label: "48hs", desc: "Liquidación" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <div className="font-bold text-white">{item.label}</div>
                      <div className="text-sm text-gray-500">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative z-10 glass rounded-3xl p-8 glow">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Oportunidad destacada</div>
                    <div className="text-xl font-bold text-white">Contrato Pocitos</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium">
                    +21.5% anual
                  </div>
                </div>

                <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary-900/50 to-purple-900/50 mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800')] bg-cover bg-center opacity-50" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white/80 text-sm">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      Subasta en vivo • 12 ofertas
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                      {formatMoneyCompact(8500, currency)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Precio hoy</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-white">18</div>
                    <div className="text-xs text-gray-500 mt-1">Meses</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-white tabular-nums whitespace-nowrap">
                      {formatMoneyCompact(600, currency)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Mensual</div>
                  </div>
                </div>

                <Link href="/marketplace" className="w-full btn-primary py-4 text-center">
                  Ver detalles de inversión
                </Link>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass rounded-2xl p-4 hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Retorno promedio</div>
                    <div className="text-lg font-bold text-green-400">18.4%</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 glass rounded-2xl p-4 hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Inversores activos</div>
                    <div className="text-lg font-bold text-white">2,847</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
