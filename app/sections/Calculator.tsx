"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Calculator, TrendingUp, DollarSign, Clock } from "lucide-react";
import Link from "next/link";
import { useCurrency } from "../components/CurrencyProvider";
import { convertFromUSD, convertToUSD, formatMoney } from "../lib/currency";

export default function CalculatorSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { currency } = useCurrency();

  // Base values stored in USD for a stable "economic value" across toggles.
  const [monthlyUSD, setMonthlyUSD] = useState(500);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(15);
  const [result, setResult] = useState({ price: 0, yield: 0, total: 0 });

  useEffect(() => {
    const total = monthlyUSD * months;
    const discount = total * (rate / 100) * (months / 12);
    const price = total - discount;
    const annualYield = ((total - price) / price) * (12 / months) * 100;

    setResult({
      price: Math.round(price),
      yield: annualYield,
      total: total,
    });
  }, [monthlyUSD, months, rate]);

  return (
    <section id="calculator" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-950/20 to-dark-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                <Calculator className="w-4 h-4" />
                Simulador inteligente
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Calculá tu <span className="text-gradient">inversión</span> en segundos
              </h2>

              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Ajustá los parámetros y descubrí cuánto podés ganar. Nuestro algoritmo te muestra el
                precio justo de mercado basado en miles de transacciones reales.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Retorno transparente</div>
                    <div className="text-sm text-gray-500">Sin costos ocultos ni sorpresas</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Liquidación rápida</div>
                    <div className="text-sm text-gray-500">Dinero en tu cuenta en 48 horas</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="glass rounded-3xl p-8 glow">
                <h3 className="text-2xl font-bold text-white mb-8">Simulá tu contrato</h3>

                <div className="mb-8">
                  <div className="flex justify-between mb-4">
                    <label className="text-gray-400">Monto mensual (USD)</label>
                    <span className="text-white font-bold">
                      {formatMoney(monthlyUSD, currency)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="50"
                    value={monthlyUSD}
                    onChange={(e) => setMonthlyUSD(Number(e.target.value))}
                    className="w-full h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    <span>{formatMoney(100, currency)}</span>
                    <span>{formatMoney(5000, currency)}</span>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex justify-between mb-4">
                    <label className="text-gray-400">Meses restantes</label>
                    <span className="text-white font-bold">{months} meses</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="36"
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="w-full h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    <span>6</span>
                    <span>36</span>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex justify-between mb-4">
                    <label className="text-gray-400">Tasa de descuento anual</label>
                    <span className="text-primary-400 font-bold">{rate}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer accent-primary-500"
                  />
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    <span>5%</span>
                    <span>30%</span>
                  </div>
                </div>

                <div className="glass rounded-2xl p-6 bg-gradient-to-br from-primary-900/50 to-transparent border-primary-500/20">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Precio estimado hoy</div>
                      <div className="text-3xl font-bold text-white">{formatMoney(result.price, currency)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Retorno anual</div>
                      <div className="text-3xl font-bold text-green-400">{result.yield.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-sm">
                    <span className="text-gray-500">Valor nominal total</span>
                    <span className="text-white font-medium">{formatMoney(result.total, currency)}</span>
                  </div>
                </div>

                <Link href="/login?role=propietario" className="w-full btn-primary mt-6 text-center">
                  Publicar contrato similar
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
