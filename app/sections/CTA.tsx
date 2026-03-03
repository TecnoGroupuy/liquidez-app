"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-950/30 to-dark-900" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary-600/20 rounded-full blur-[120px]" />

      <div className="relative z-10 section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              Empezá hoy mismo
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              ¿Listo para transformar tu <span className="text-gradient">activo inmobiliario</span>?
            </h2>

            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Unite a miles de propietarios e inversores que ya están revolucionando el mercado inmobiliario.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="btn-primary text-lg px-10 py-5 group inline-flex items-center justify-center gap-2"
              >
                Crear cuenta gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a className="btn-secondary text-lg px-10 py-5" href="mailto:hola@liquidez.app?subject=Demo%20Liquidez">
                Agendar demo
              </a>
            </div>

            <p className="mt-8 text-sm text-gray-500">
              Sin tarjeta de crédito • Sin compromisos • Cancelá cuando quieras
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
