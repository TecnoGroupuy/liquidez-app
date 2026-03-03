'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Home, TrendingUp, ChevronDown, X } from 'lucide-react'

interface Role {
  id: 'public' | 'admin' | 'propietario' | 'inversor'
  name: string
  icon: any
  color: string
  description: string
}

const roles: Role[] = [
  {
    id: 'public',
    name: 'Landing Pública',
    icon: Home,
    color: 'from-gray-500 to-gray-600',
    description: 'Vista para visitantes',
  },
  {
    id: 'propietario',
    name: 'Panel Propietario',
    icon: Home,
    color: 'from-blue-500 to-blue-600',
    description: 'Publicar y gestionar contratos',
  },
  {
    id: 'inversor',
    name: 'Panel Inversor',
    icon: TrendingUp,
    color: 'from-green-500 to-green-600',
    description: 'Invertir y gestionar cartera',
  },
  {
    id: 'admin',
    name: 'Panel Admin',
    icon: Shield,
    color: 'from-purple-500 to-purple-600',
    description: 'Moderación y configuración',
  },
]

export default function RoleSwitcher() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentRole, setCurrentRole] = useState<Role>(roles[0])

  const handleRoleChange = (role: Role) => {
    setCurrentRole(role)
    setIsOpen(false)

    const paths: Record<string, string> = {
      public: '/',
      propietario: '/propietario',
      inversor: '/inversor',
      admin: '/admin',
    }

    window.location.href = paths[role.id]
  }

  return (
    <>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-6 left-6 z-50"
      >
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 glass rounded-2xl px-4 py-3 hover:scale-105 transition-transform shadow-2xl"
        >
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${currentRole.color} flex items-center justify-center`}
          >
            <currentRole.icon className="w-5 h-5 text-white" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs text-gray-400">Vista actual</div>
            <div className="text-sm font-semibold text-white">{currentRole.name}</div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-6 bottom-24 z-50 w-80 glass rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Cambiar vista</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleChange(role)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                      currentRole.id === role.id
                        ? 'bg-white/10 border border-white/20'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center`}
                    >
                      <role.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white">{role.name}</div>
                      <div className="text-xs text-gray-400">{role.description}</div>
                    </div>
                    {currentRole.id === role.id && (
                      <div className="ml-auto w-2 h-2 rounded-full bg-primary-500" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-gray-500 text-center">
                  Esta barra es solo para demo. En producción, el rol se asigna automáticamente.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

