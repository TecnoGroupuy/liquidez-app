"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Home, TrendingUp, ArrowRight } from "lucide-react";

type RoleId = "propietario" | "inversor" | "admin";

const roles: Array<{
  id: RoleId;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  href: string;
}> = [
  {
    id: "propietario",
    name: "Propietario",
    description: "Publicá y gestioná tus contratos",
    icon: Home,
    gradient: "from-blue-500 to-blue-600",
    href: "/propietario",
  },
  {
    id: "inversor",
    name: "Inversor",
    description: "Invertí y administrá tu cartera",
    icon: TrendingUp,
    gradient: "from-green-500 to-green-600",
    href: "/inversor",
  },
  {
    id: "admin",
    name: "Admin",
    description: "Moderación y configuración",
    icon: Shield,
    gradient: "from-purple-500 to-purple-600",
    href: "/admin",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<RoleId>("inversor");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const selected = roles.find((r) => r.id === role) ?? roles[1];

  const handleContinue = () => {
    router.push(selected.href);
  };

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("role");
    const roleFromQuery = (raw ?? "").toLowerCase();
    if (roleFromQuery === "admin" || roleFromQuery === "propietario" || roleFromQuery === "inversor") {
      setRole(roleFromQuery);
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-900">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-950/20 to-dark-900" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary-600/15 rounded-full blur-[120px]" />

      <div className="relative z-10 section-padding pt-28 pb-16">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="text-gray-400 hover:text-white text-sm">
            ← Volver a la landing
          </Link>

          <div className="glass rounded-3xl p-8 mt-6">
            <div className="flex items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">Iniciar sesión</h1>
                <p className="text-gray-400 mt-2">
                  Demo: elegí un rol y entrá al panel (sin autenticación real).
                </p>
              </div>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${selected.gradient} flex items-center justify-center`}>
                <selected.icon className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-8">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`rounded-2xl p-4 text-left border transition-all ${
                    role === r.id ? "bg-white/10 border-white/20" : "bg-white/5 border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center mb-3`}>
                    <r.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="font-semibold text-white">{r.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{r.description}</div>
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Contraseña</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>

            <button type="button" className="w-full btn-primary flex items-center justify-center gap-2" onClick={handleContinue}>
              Entrar como {selected.name}
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-xs text-gray-500 mt-6 text-center">
              En producción, esto se reemplaza por autenticación real (email, Google, etc.) y permisos por rol.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
