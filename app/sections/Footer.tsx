import Link from "next/link";
import { Twitter, Linkedin, Instagram, Mail } from "lucide-react";

const footerLinks = {
  Producto: ["Marketplace", "Simulador", "API", "Precios"],
  Empresa: ["Sobre nosotros", "Blog", "Carreras", "Prensa"],
  Recursos: ["Documentación", "Centro de ayuda", "Términos", "Privacidad"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-900">
      <div className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-12">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">L</span>
                </div>
                <span className="text-xl font-bold text-white">Liquidez</span>
              </Link>
              <p className="text-gray-400 mb-6 max-w-sm">
                La plataforma líder de inversión inmobiliaria en Latinoamérica. Conectamos propietarios con inversores de forma segura y transparente.
              </p>
              <div className="flex gap-4">
                {[Twitter, Linkedin, Instagram, Mail].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-semibold text-white mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2024 Liquidez. Todos los derechos reservados.</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">
                Términos de servicio
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Política de privacidad
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
