import { AlertTriangle, AlertCircle, CheckCircle2 } from "lucide-react"
import type { MaterialObra } from "@/types"
import { formatCurrency } from "@/lib/utils"

interface MaterialesPanelProps {
  materiales: MaterialObra[]
}

const estadoConfig = {
  ok: { label: "OK", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50 border-green-100" },
  bajo: { label: "Stock bajo", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50 border-amber-100" },
  faltante: { label: "Faltante", icon: AlertCircle, color: "text-red-600", bg: "bg-red-50 border-red-100" },
}

export default function MaterialesPanel({ materiales }: MaterialesPanelProps) {
  const faltantes = materiales.filter((m) => m.estadoStock === "faltante")
  const bajos = materiales.filter((m) => m.estadoStock === "bajo")

  return (
    <div className="space-y-4">
      {/* Alerts */}
      {(faltantes.length > 0 || bajos.length > 0) && (
        <div className="space-y-2">
          {faltantes.map((m) => (
            <div key={m.materialId} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-100">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span className="text-sm font-semibold text-red-700">
                Material faltante: {m.materialNombre} — se necesitan {m.cantidadEstimada} {m.unidad} (disponible: 0)
              </span>
            </div>
          ))}
          {bajos.map((m) => (
            <div key={m.materialId} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-100">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-sm font-semibold text-amber-700">
                Stock bajo: {m.materialNombre} — verificar disponibilidad para avance
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white overflow-hidden shadow-lg shadow-brand-primary/5">
        <div className="hidden md:grid grid-cols-6 px-5 py-3 bg-brand-bg border-b border-brand-primary/5">
          <span className="col-span-2 text-xs font-bold uppercase tracking-wider text-brand-primary/50">Material</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-center">Estimado</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-center">Usado</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-right">Costo est.</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-right">Estado</span>
        </div>

        {materiales.map((m) => {
          const pct = m.cantidadEstimada > 0 ? Math.round((m.cantidadUsada / m.cantidadEstimada) * 100) : 0
          const config = estadoConfig[m.estadoStock]
          const Icon = config.icon
          const costoEstimado = m.cantidadEstimada * m.precioUnitario

          return (
            <div key={m.materialId} className="px-5 py-4 border-b border-brand-primary/5 last:border-0">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-2 items-center">
                {/* Name + code */}
                <div className="md:col-span-2">
                  <div className="font-semibold text-brand-primary text-sm">{m.materialNombre}</div>
                  <div className="text-xs font-mono text-brand-primary/40">{m.codigo}</div>
                </div>
                {/* Estimado */}
                <div className="text-sm text-brand-primary/60 text-center">
                  {m.cantidadEstimada} {m.unidad}
                </div>
                {/* Usado + bar */}
                <div className="flex flex-col gap-1 items-center">
                  <span className="text-sm font-bold text-brand-primary">{m.cantidadUsada} {m.unidad}</span>
                  <div className="w-full bg-brand-primary/10 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${pct >= 100 ? "bg-green-500" : "bg-brand-accent"}`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-brand-primary/40">{pct}%</span>
                </div>
                {/* Costo */}
                <div className="text-sm text-brand-primary/70 text-right">{formatCurrency(costoEstimado)}</div>
                {/* Estado */}
                <div className="flex justify-end">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${config.bg} ${config.color}`}>
                    <Icon className="w-3 h-3" />
                    {config.label}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between px-5 py-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
        <span className="text-sm font-bold text-brand-primary">Total estimado en materiales</span>
        <span className="text-lg font-extrabold text-brand-primary">
          {formatCurrency(materiales.reduce((s, m) => s + m.cantidadEstimada * m.precioUnitario, 0))}
        </span>
      </div>
    </div>
  )
}
