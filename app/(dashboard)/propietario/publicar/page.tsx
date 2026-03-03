'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight,
  ChevronLeft,
  Upload,
  FileText,
  DollarSign,
  CheckCircle,
  Home,
  Gavel,
  Tag,
} from 'lucide-react'
import Link from 'next/link'

const steps = [
  { id: 1, name: 'Tipo', icon: Home },
  { id: 2, name: 'Datos', icon: FileText },
  { id: 3, name: 'Precio', icon: DollarSign },
  { id: 4, name: 'Documentos', icon: Upload },
  { id: 5, name: 'Revisión', icon: CheckCircle },
]

export default function PublicarPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    type: '',
    modality: 'fixed',
    title: '',
    monthly: '',
    months: '',
    price: '',
    description: '',
    documents: [] as any[],
  })

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 5))
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  return (
    <div className="min-h-screen bg-dark-900 p-6 lg:p-10">
      <div className="max-w-3xl mx-auto mb-10">
        <Link
          href="/propietario"
          className="text-gray-400 hover:text-white mb-4 inline-flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" /> Volver al panel
        </Link>
        <h1 className="text-3xl font-bold text-white">Nueva publicación</h1>
        <p className="text-gray-400">Completá los datos de tu contrato o propiedad.</p>
      </div>

      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex flex-col items-center ${
                  currentStep >= step.id ? 'text-white' : 'text-gray-600'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-colors ${
                    currentStep > step.id
                      ? 'bg-green-500'
                      : currentStep === step.id
                        ? 'bg-blue-500'
                        : 'bg-white/5'
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <span className="text-sm font-medium hidden sm:block">{step.name}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 sm:w-24 h-0.5 mx-2 sm:mx-4 ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-white/10'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="glass rounded-3xl p-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6">¿Qué querés publicar?</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'contract' })}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      formData.type === 'contract'
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                      <FileText className="w-7 h-7 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Contrato de alquiler</h3>
                    <p className="text-gray-400">
                      Vendé el derecho de cobro de alquileres futuros y obtené liquidez inmediata.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'property' })}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      formData.type === 'property'
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                      <Home className="w-7 h-7 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Propiedad con usufructo</h3>
                    <p className="text-gray-400">
                      Vendé la nuda propiedad manteniendo el usufructo vitalicio o temporal.
                    </p>
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6">
                  Datos del {formData.type === 'contract' ? 'contrato' : 'propiedad'}
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Título de la publicación
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: Contrato Alquiler - Pocitos, 2 dormitorios"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  {formData.type === 'contract' ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Monto mensual (USD)
                        </label>
                        <input
                          type="number"
                          placeholder="500"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                          value={formData.monthly}
                          onChange={(e) => setFormData({ ...formData, monthly: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Meses restantes
                        </label>
                        <input
                          type="number"
                          placeholder="12"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                          value={formData.months}
                          onChange={(e) => setFormData({ ...formData, months: e.target.value })}
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Dirección / Zona
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Punta del Este, Barrio San Rafael"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Descripción
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe el inmueble, ubicación, condiciones del inquilino..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6">Modalidad de venta</h2>

                <div className="flex gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, modality: 'fixed' })}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      formData.modality === 'fixed'
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10'
                    }`}
                  >
                    <Tag className="w-6 h-6 mb-2 text-blue-400" />
                    <div className="font-semibold text-white">Precio fijo</div>
                    <div className="text-sm text-gray-500">Vos definís el precio</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, modality: 'auction' })}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      formData.modality === 'auction'
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-white/10'
                    }`}
                  >
                    <Gavel className="w-6 h-6 mb-2 text-purple-400" />
                    <div className="font-semibold text-white">Subasta</div>
                    <div className="text-sm text-gray-500">El mercado define el precio</div>
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      {formData.modality === 'fixed'
                        ? 'Precio de venta (USD)'
                        : 'Precio inicial (USD)'}
                    </label>
                    <input
                      type="number"
                      placeholder="8000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>

                  {formData.modality === 'auction' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Duración de la subasta
                      </label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500">
                        <option value="3">3 días</option>
                        <option value="7">7 días</option>
                        <option value="14">14 días</option>
                        <option value="30">30 días</option>
                      </select>
                    </div>
                  )}

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h4 className="font-medium text-white mb-4">Vista previa del retorno</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-white">$6,000</div>
                        <div className="text-xs text-gray-500">Total a cobrar</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">$4,800</div>
                        <div className="text-xs text-gray-500">Precio hoy</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400">25%</div>
                        <div className="text-xs text-gray-500">Retorno anual</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6">Documentación</h2>

                <div className="space-y-6">
                  <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-blue-500/50 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <div className="font-medium text-white mb-2">
                      Arrastrá archivos o hacé click para subir
                    </div>
                    <div className="text-sm text-gray-500">
                      PDF, JPG o PNG. Máximo 10MB por archivo.
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-white">Documentos requeridos:</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 text-xs">
                          !
                        </div>
                        Contrato de alquiler firmado
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 text-xs">
                          !
                        </div>
                        Últimos 3 comprobantes de pago
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-gray-500 text-xs">
                          +
                        </div>
                        Garantía (opcional pero recomendado)
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">¡Listo para enviar!</h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Revisá los datos antes de confirmar. Una vez enviada, nuestro equipo revisará tu
                  publicación en las próximas 24 horas.
                </p>

                <div className="glass rounded-2xl p-6 text-left mb-8">
                  <h4 className="font-medium text-white mb-4">Resumen</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tipo:</span>
                      <span className="text-white capitalize">
                        {formData.type === 'contract'
                          ? 'Contrato de alquiler'
                          : 'Propiedad con usufructo'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Título:</span>
                      <span className="text-white">{formData.title || 'No definido'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Modalidad:</span>
                      <span className="text-white capitalize">
                        {formData.modality === 'fixed' ? 'Precio fijo' : 'Subasta'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Precio:</span>
                      <span className="text-white">${formData.price || '0'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button className="btn-secondary" onClick={prevStep} type="button">
                    Revisar datos
                  </button>
                  <Link href="/propietario" className="btn-primary">
                    Confirmar y enviar
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {currentStep < 5 && (
            <div className="flex justify-between mt-8 pt-8 border-t border-white/10">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                type="button"
              >
                <ChevronLeft className="w-5 h-5" /> Atrás
              </button>
              <button
                onClick={nextStep}
                className="btn-primary inline-flex items-center gap-2"
                type="button"
              >
                {currentStep === 4 ? 'Revisar' : 'Continuar'}{' '}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

