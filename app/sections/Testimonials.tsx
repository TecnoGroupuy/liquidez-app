"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Propietaria",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    content:
      "Vendí mi contrato de alquiler en 3 días. El proceso fue increíblemente simple y recibí el dinero en mi cuenta sin complicaciones. Mucho mejor que esperar meses cobrando cuota a cuota.",
    rating: 5,
  },
  {
    name: "Carlos Rodríguez",
    role: "Inversor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    content:
      "Llevo 2 años invirtiendo en la plataforma. Los retornos son reales, los contratos están verificados y el soporte es excelente. Ya tengo 8 contratos en mi cartera.",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    role: "Propietaria",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    content:
      "Necesitaba liquidez urgente para invertir en otro negocio. Liquidez me permitió capitalizar mi activo inmobiliario sin vender la propiedad. Una solución brillante.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-32 relative" ref={ref}>
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Lo que dicen nuestros <span className="text-gradient">usuarios</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Miles de propietarios e inversores ya confían en nosotros.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass rounded-3xl p-8 card-hover relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-500/20" />

                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${testimonial.image})` }}
                  />
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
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
