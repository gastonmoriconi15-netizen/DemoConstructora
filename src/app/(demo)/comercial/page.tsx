"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import TabsBar from "@/components/ui/TabsBar"
import DataTable, { type Column } from "@/components/ui/DataTable"
import StatusBadge from "@/components/ui/StatusBadge"
import { useCrmStore } from "@/store/useCrmStore"
import { initialCotizaciones } from "@/data/cotizaciones"
import { formatCurrency, formatDate } from "@/lib/utils"
import type { Cotizacion } from "@/types"

const KanbanBoard = dynamic(() => import("@/components/modules/comercial/KanbanBoard"), {
  ssr: false,
  loading: () => <div className="h-64 rounded-2xl bg-gray-100 animate-pulse" />,
})

export default function ComercialPage() {
  const { leads } = useCrmStore()
  const [tab, setTab] = useState("pipeline")

  const cotizacionColumns: Column<Cotizacion>[] = [
    { key: "numero", header: "Número", render: (r) => <span className="font-mono font-bold text-brand-accent text-xs">{r.numero}</span> },
    { key: "cliente", header: "Cliente", render: (r) => <span className="font-semibold">{r.cliente}</span> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "total", header: "Total", render: (r) => <span className="font-bold">{formatCurrency(r.total)}</span> },
    { key: "fechaCreacion", header: "Fecha", render: (r) => <span className="text-xs text-brand-primary/60">{formatDate(r.fechaCreacion)}</span> },
    { key: "fechaVencimiento", header: "Vencimiento", render: (r) => <span className="text-xs text-brand-primary/60">{formatDate(r.fechaVencimiento)}</span> },
    {
      key: "acciones", header: "",
      render: (r) => (
        <Link href={`/comercial/${r.id}`} className="text-brand-accent text-xs font-bold hover:underline">
          Ver detalle →
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <TabsBar
        tabs={[
          { key: "pipeline", label: "Pipeline CRM", count: leads.length },
          { key: "cotizaciones", label: "Cotizaciones", count: initialCotizaciones.length },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === "pipeline" ? (
        <KanbanBoard />
      ) : (
        <DataTable data={initialCotizaciones} columns={cotizacionColumns} />
      )}
    </div>
  )
}
