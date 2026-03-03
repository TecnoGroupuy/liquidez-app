"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Gavel, Wallet, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Upload,
    title: "Publicá tu contrato",
    description:
      "Subí tu contrato de alquiler o propiedad con usufructo. Definí si querés precio fijo o subasta.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Gavel,
    title: "Recibí ofertas",
    description:
      "Inversores calificados pujan por tu activo. Vos elegís la mejor propuesta en tiempo real.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Wallet,
    title: "Cobrá inmediato",
    description:
      "Liquidación en 48 horas. El inversor se queda con el derecho de cobro, vos con la liquidez.",
    color: "from-green-500 to-green-600",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-32 relative" ref={ref}>
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Tres pasos para <span className="text-gradient">transformar</span> tu activo
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Sin bancos, sin papeleo infinito, sin comisiones ocultas. La forma más eficiente de
              monetizar tu propiedad.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-green-500/50" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                <div className="glass rounded-3xl p-8 h-full card-hover group">
                  <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-dark-900 border border-white/20 flex items-center justify-center text-sm font-bold text-white">
                    {index + 1}
                  </div>

                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>

                  <button className="mt-6 flex items-center gap-2 text-primary-400 font-medium group-hover:gap-3 transition-all">
                    Conocer más <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-20 glass rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">¿Sos propietario o inversor?</h3>
                <p className="text-gray-400 mb-8 text-lg">
                  La plataforma se adapta a tu rol. Accedé a herramientas específicas para maximizar tu resultado.
                </p>
                <div className="flex gap-4">
                  <Link href="/login?role=propietario" className="flex-1 btn-primary text-center">
                    Soy propietario
                  </Link>
                  <Link href="/login?role=inversor" className="flex-1 btn-secondary text-center">
                    Soy inversor
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">48hs</div>
                  <div className="text-sm text-gray-500">Promedio de venta</div>
                </div>
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">0%</div>
                  <div className="text-sm text-gray-500">Comisión para vendedores</div>
                </div>
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">100%</div>
                  <div className="text-sm text-gray-500">De inversores verificados</div>
                </div>
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">24/7</div>
                  <div className="text-sm text-gray-500">Soporte disponible</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
