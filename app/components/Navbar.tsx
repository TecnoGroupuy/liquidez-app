"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCurrency } from "./CurrencyProvider";

const navLinks = [
  { name: "Cómo funciona", href: "#how-it-works" },
  { name: "Oportunidades", href: "#deals" },
  { name: "Simulador", href: "#calculator" },
  { name: "Nosotros", href: "#testimonials" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-dark-900/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
        }`}
      >
        <div className="section-padding">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-xl font-bold text-white">Liquidez</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={[
                    "rounded-lg px-3 py-2 text-xs font-bold transition",
                    currency === "USD" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white",
                  ].join(" ")}
                  aria-pressed={currency === "USD"}
                >
                  USD
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("UYU")}
                  className={[
                    "rounded-lg px-3 py-2 text-xs font-bold transition",
                    currency === "UYU" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white",
                  ].join(" ")}
                  aria-pressed={currency === "UYU"}
                >
                  UYU
                </button>
              </div>

              <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Iniciar sesión
              </Link>
              <Link href="/login" className="btn-primary text-sm py-3 px-6">
                Comenzar ahora
              </Link>
            </div>

            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark-900 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-semibold text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <hr className="border-white/10 my-4" />

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="text-sm font-semibold text-gray-300">Moneda</div>
                <div className="flex items-center rounded-xl border border-white/10 bg-dark-900 p-1">
                  <button
                    type="button"
                    onClick={() => setCurrency("USD")}
                    className={[
                      "rounded-lg px-3 py-2 text-xs font-bold transition",
                      currency === "USD" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white",
                    ].join(" ")}
                    aria-pressed={currency === "USD"}
                  >
                    USD
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency("UYU")}
                    className={[
                      "rounded-lg px-3 py-2 text-xs font-bold transition",
                      currency === "UYU" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white",
                    ].join(" ")}
                    aria-pressed={currency === "UYU"}
                  >
                    UYU
                  </button>
                </div>
              </div>

              <Link
                href="/login"
                className="btn-primary w-full text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Comenzar ahora
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

