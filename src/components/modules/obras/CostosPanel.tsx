import type { CostosObra } from "@/types"
import { formatCurrency } from "@/lib/utils"
import ProgressBar from "@/components/ui/ProgressBar"

interface CostasPanelProps {
  costos: CostosObra
  presupuesto: number
}

interface CostoRow {
  label: string
  pres: number
  real: number
}

function DesvioIndicator({ pres, real }: { pres: number; real: number }) {
  if (pres === 0) return <span className="text-brand-primary/30 text-xs">—</span>
  const pct = ((real - pres) / pres) * 100
  const isOver = pct > 0
  return (
    <span className={`text-xs font-bold ${isOver ? "text-red-600" : "text-green-600"}`}>
      {isOver ? "+" : ""}{pct.toFixed(1)}%
    </span>
  )
}

export default function CostosPanel({ costos, presupuesto }: CostasPanelProps) {
  const rows: CostoRow[] = [
    { label: "Materiales", pres: costos.presupuestoMateriales, real: costos.costoRealMateriales },
    { label: "Mano de Obra", pres: costos.presupuestoManoObra, real: costos.costoRealManoObra },
    { label: "Indirectos", pres: costos.presupuestoIndirectos, real: costos.costoRealIndirectos },
  ]

  const totalPres = costos.presupuestoMateriales + costos.presupuestoManoObra + costos.presupuestoIndirectos
  const totalReal = costos.costoRealMateriales + costos.costoRealManoObra + costos.costoRealIndirectos
  const margen = presupuesto - totalPres
  const rentabilidad = presupuesto > 0 ? ((margen / presupuesto) * 100).toFixed(1) : "0.0"

  return (
    <div className="space-y-5">
      {/* Breakdown rows */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white overflow-hidden shadow-lg shadow-brand-primary/5">
        <div className="grid grid-cols-4 px-5 py-3 bg-brand-bg border-b border-brand-primary/5">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50">Categoría</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-right">Presupuesto</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-right">Real acum.</span>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50 text-right">Desvío</span>
        </div>
        {rows.map((row) => {
          const pct = row.pres > 0 ? Math.min((row.real / row.pres) * 100, 150) : 0
          const isOver = row.real > row.pres && row.pres > 0
          return (
            <div key={row.label} className="px-5 py-4 border-b border-brand-primary/5 last:border-0">
              <div className="grid grid-cols-4 items-center mb-2">
                <span className="text-sm font-semibold text-brand-primary">{row.label}</span>
                <span className="text-sm text-brand-primary/60 text-right">{formatCurrency(row.pres)}</span>
                <span className={`text-sm font-bold text-right ${isOver ? "text-red-600" : "text-brand-primary"}`}>
                  {formatCurrency(row.real)}
                </span>
                <div className="text-right">
                  <DesvioIndicator pres={row.pres} real={row.real} />
                </div>
              </div>
              {row.pres > 0 && (
                <ProgressBar
                  value={pct}
                  showLabel={false}
                  color={isOver ? "bg-red-400" : "bg-brand-accent"}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Costo estimado total</div>
          <div className="text-2xl font-extrabold text-brand-primary">{formatCurrency(totalPres)}</div>
        </div>
        <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Costo real acumulado</div>
          <div className={`text-2xl font-extrabold ${totalReal > totalPres ? "text-red-600" : "text-brand-primary"}`}>
            {formatCurrency(totalReal)}
          </div>
        </div>
        <div className="rounded-2xl border border-brand-accent/20 bg-brand-accent/5 p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Rentabilidad estimada</div>
          <div className="text-2xl font-extrabold text-brand-accent">{rentabilidad}%</div>
          <div className="text-xs text-brand-primary/50 mt-1">Margen: {formatCurrency(margen)}</div>
        </div>
      </div>
    </div>
  )
}
