import { CheckCircle, Clock, AlertCircle } from "lucide-react"
import type { Cuota, CostosObra } from "@/types"
import { formatCurrency, formatDate } from "@/lib/utils"
import StatusBadge from "@/components/ui/StatusBadge"

interface FinancieroPanelProps {
  cuotas: Cuota[]
  presupuesto: number
  facturado: number
  costos: CostosObra
}

export default function FinancieroPanel({ cuotas, presupuesto, facturado, costos }: FinancieroPanelProps) {
  const cobrado = cuotas.filter((c) => c.estado === "pagada").reduce((s, c) => s + c.monto, 0)
  const pendiente = cuotas.filter((c) => c.estado === "pendiente").reduce((s, c) => s + c.monto, 0)
  const vencido = cuotas.filter((c) => c.estado === "vencida").reduce((s, c) => s + c.monto, 0)
  const costoTotal = costos.costoRealMateriales + costos.costoRealManoObra + costos.costoRealIndirectos
  const resultado = cobrado - costoTotal

  return (
    <div className="space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-brand-primary/10 p-4 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Presupuesto</div>
          <div className="text-xl font-extrabold text-brand-primary">{formatCurrency(presupuesto)}</div>
        </div>
        <div className="rounded-2xl bg-green-50 border border-green-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-3.5 h-3.5 text-green-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-green-600">Cobrado</span>
          </div>
          <div className="text-xl font-extrabold text-green-700">{formatCurrency(cobrado)}</div>
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Pendiente</span>
          </div>
          <div className="text-xl font-extrabold text-amber-700">{formatCurrency(pendiente)}</div>
        </div>
        <div className={`rounded-2xl border p-4 ${vencido > 0 ? "bg-red-50 border-red-100" : "bg-white border-brand-primary/10"}`}>
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle className={`w-3.5 h-3.5 ${vencido > 0 ? "text-red-600" : "text-brand-primary/40"}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${vencido > 0 ? "text-red-600" : "text-brand-primary/40"}`}>Vencido</span>
          </div>
          <div className={`text-xl font-extrabold ${vencido > 0 ? "text-red-700" : "text-brand-primary/30"}`}>
            {formatCurrency(vencido)}
          </div>
        </div>
      </div>

      {/* Resultado financiero */}
      <div className={`rounded-2xl border p-5 flex items-center justify-between ${resultado >= 0 ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"}`}>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 mb-1">Resultado (cobrado − costos reales)</div>
          <div className={`text-2xl font-extrabold ${resultado >= 0 ? "text-green-700" : "text-red-700"}`}>
            {resultado >= 0 ? "+" : ""}{formatCurrency(resultado)}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-brand-primary/40 mb-1">Costo real acum.</div>
          <div className="font-bold text-brand-primary">{formatCurrency(costoTotal)}</div>
        </div>
      </div>

      {/* Cuotas table */}
      <div>
        <h4 className="font-extrabold text-brand-primary mb-3">Cuotas de cobro</h4>
        {cuotas.length === 0 ? (
          <div className="text-center py-8 text-brand-primary/30 text-sm">Sin cuotas registradas para esta obra</div>
        ) : (
          <div className="rounded-2xl border border-brand-primary/10 bg-white overflow-hidden shadow-lg shadow-brand-primary/5">
            {cuotas.map((c, i) => (
              <div key={c.id} className={`flex items-center justify-between px-5 py-3.5 ${i < cuotas.length - 1 ? "border-b border-brand-primary/5" : ""}`}>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-brand-primary truncate">{c.descripcion}</div>
                  <div className="text-xs text-brand-primary/40 mt-0.5">
                    Vence: {formatDate(c.fechaVencimiento)}
                    {c.fechaPago && <span className="ml-3">Pagado: {formatDate(c.fechaPago)}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <span className="font-bold text-brand-primary">{formatCurrency(c.monto)}</span>
                  <StatusBadge status={c.estado} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
