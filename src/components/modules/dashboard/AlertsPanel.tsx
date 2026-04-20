import { AlertTriangle, AlertCircle } from "lucide-react"
import type { Alerta } from "@/types"

export default function AlertsPanel({ alertas }: { alertas: Alerta[] }) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <h3 className="font-extrabold text-brand-primary mb-4">Alertas</h3>
      <div className="space-y-2">
        {alertas.map((al) => (
          <div
            key={al.id}
            className={`flex items-start gap-3 p-3 rounded-xl ${
              al.tipo === "danger" ? "bg-red-50 border border-red-100" : "bg-amber-50 border border-amber-100"
            }`}
          >
            <div className={`flex-shrink-0 mt-0.5 ${al.tipo === "danger" ? "text-red-500" : "text-amber-500"}`}>
              {al.tipo === "danger"
                ? <AlertCircle className="w-4 h-4" />
                : <AlertTriangle className="w-4 h-4" />}
            </div>
            <p className={`text-xs font-medium ${al.tipo === "danger" ? "text-red-700" : "text-amber-700"}`}>
              {al.mensaje}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
