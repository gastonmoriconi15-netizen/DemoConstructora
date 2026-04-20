"use client"

import Link from "next/link"
import { useState } from "react"
import { Plus, MapPin, User, Calendar } from "lucide-react"
import StatusBadge from "@/components/ui/StatusBadge"
import ProgressBar from "@/components/ui/ProgressBar"
import TabsBar from "@/components/ui/TabsBar"
import { useObrasStore } from "@/store/useObrasStore"
import { formatCurrency } from "@/lib/utils"
import type { ObraEstado } from "@/types"

const allTabs = [
  { key: "todas", label: "Todas" },
  { key: "en_ejecucion", label: "En ejecución" },
  { key: "planificacion", label: "Planificación" },
  { key: "pausada", label: "Pausadas" },
  { key: "finalizada", label: "Finalizadas" },
]

export default function ObrasPage() {
  const { obras } = useObrasStore()
  const [filter, setFilter] = useState("todas")

  const filtered = filter === "todas" ? obras : obras.filter((o) => o.estado === filter)

  const tabs = allTabs.map((t) => ({
    ...t,
    count: t.key === "todas" ? obras.length : obras.filter((o) => o.estado === t.key).length,
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <TabsBar tabs={tabs} active={filter} onChange={setFilter} />
        <button className="bg-brand-accent text-brand-primary rounded-xl px-4 py-2.5 font-bold text-sm transition hover:brightness-95 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nueva Obra
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((obra) => (
          <Link key={obra.id} href={`/obras/${obra.id}`}>
            <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5 hover:shadow-xl hover:border-brand-accent/30 transition cursor-pointer h-full flex flex-col gap-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-brand-primary text-sm leading-snug flex-1">{obra.nombre}</h3>
                <StatusBadge status={obra.estado} />
              </div>

              {/* Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold tracking-[0.15em] uppercase text-brand-primary/50">Avance</span>
                  <span className="text-xs font-bold text-brand-accent">{obra.avance}%</span>
                </div>
                <ProgressBar value={obra.avance} showLabel={false} />
              </div>

              {/* Info */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-brand-primary/60">
                  <User className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{obra.cliente}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-primary/60">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{obra.ubicacion}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-primary/60">
                  <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Entrega: {obra.fechaEntrega}</span>
                </div>
              </div>

              {/* Budget */}
              <div className="mt-auto pt-3 border-t border-brand-primary/5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-brand-primary/40 uppercase tracking-wider font-bold">Presupuesto</div>
                  <div className="font-extrabold text-brand-primary text-base">{formatCurrency(obra.presupuesto)}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-brand-primary/40 uppercase tracking-wider font-bold">Facturado</div>
                  <div className="font-bold text-green-600 text-sm">{formatCurrency(obra.facturado)}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-brand-primary/30 text-sm">
          No hay obras en este estado
        </div>
      )}
    </div>
  )
}
