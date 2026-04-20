"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { HardHat, Zap } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("demo@constructflow.com")
  const [password, setPassword] = useState("demo1234")
  const [loading, setLoading] = useState(false)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push("/dashboard"), 800)
  }

  return (
    <div className="min-h-screen bg-brand-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 justify-center">
          <div className="w-12 h-12 bg-brand-accent rounded-2xl flex items-center justify-center">
            <HardHat className="w-7 h-7 text-brand-primary" />
          </div>
          <div>
            <div className="text-white font-extrabold text-2xl tracking-tight">ConstructFlow</div>
            <div className="text-white/50 text-xs font-mono">Gestión de Obras y Proyectos</div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h1 className="text-white font-extrabold text-xl mb-1">Ingresar al sistema</h1>
          <p className="text-white/50 text-sm mb-8">Acceso demo con credenciales preconfiguradas</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 block mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/10 px-3 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-accent text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 block mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/10 px-3 py-2.5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-accent text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-brand-accent text-brand-primary rounded-xl px-4 py-3 font-bold transition hover:brightness-95 disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-pulse">Ingresando...</span>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Ingresar
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-white/30 text-xs text-center">
              Credenciales demo: demo@constructflow.com / demo1234
            </p>
          </div>
        </div>

        <p className="text-white/20 text-xs text-center mt-6">
          ConstructFlow © 2025 — Demo Version
        </p>
      </div>
    </div>
  )
}
