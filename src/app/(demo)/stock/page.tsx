"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"
import DataTable, { type Column } from "@/components/ui/DataTable"
import StatusBadge from "@/components/ui/StatusBadge"
import TabsBar from "@/components/ui/TabsBar"
import { useStockStore } from "@/store/useStockStore"
import { formatCurrency } from "@/lib/utils"
import type { Material, MovimientoStock } from "@/types"

export default function StockPage() {
  const { materiales, movimientos } = useStockStore()
  const [tab, setTab] = useState("materiales")

  const bajosMinimo = materiales.filter((m) => m.stockActual <= m.stockMinimo).length

  const materialColumns: Column<Material>[] = [
    { key: "codigo", header: "Código", render: (r) => <span className="font-mono text-xs text-brand-primary/60">{r.codigo}</span> },
    { key: "nombre", header: "Material", render: (r) => <span className="font-semibold">{r.nombre}</span> },
    { key: "categoria", header: "Categoría", render: (r) => <StatusBadge status={r.categoria} /> },
    {
      key: "stock", header: "Stock",
      render: (r) => (
        <div className="flex items-center gap-2">
          <span className={`font-bold ${r.stockActual <= r.stockMinimo ? "text-red-600" : "text-green-600"}`}>
            {r.stockActual}
          </span>
          <span className="text-brand-primary/40 text-xs">/ mín {r.stockMinimo} {r.unidad}</span>
          {r.stockActual <= r.stockMinimo && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
        </div>
      ),
    },
    { key: "precioUnitario", header: "Precio Unit.", render: (r) => formatCurrency(r.precioUnitario) },
    { key: "proveedor", header: "Proveedor", render: (r) => <span className="text-brand-primary/60 text-xs">{r.proveedor}</span> },
  ]

  const movimientoColumns: Column<MovimientoStock>[] = [
    { key: "fecha", header: "Fecha", render: (r) => <span className="text-xs text-brand-primary/60 font-mono">{r.fecha}</span> },
    {
      key: "tipo", header: "Tipo",
      render: (r) => (
        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
          r.tipo === "entrada" ? "bg-green-100 text-green-700" :
          r.tipo === "salida" ? "bg-red-100 text-red-700" :
          r.tipo === "reserva" ? "bg-yellow-100 text-yellow-700" :
          "bg-gray-100 text-gray-700"
        }`}>{r.tipo.charAt(0).toUpperCase() + r.tipo.slice(1)}</span>
      ),
    },
    { key: "materialNombre", header: "Material", render: (r) => <span className="font-semibold text-sm">{r.materialNombre}</span> },
    { key: "cantidad", header: "Cantidad", render: (r) => <span className="font-bold">{r.cantidad}</span> },
    { key: "obraNombre", header: "Obra", render: (r) => <span className="text-xs text-brand-primary/60">{r.obraNombre ?? "—"}</span> },
    { key: "nota", header: "Nota", render: (r) => <span className="text-xs text-brand-primary/50">{r.nota}</span> },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <TabsBar
          tabs={[
            { key: "materiales", label: "Materiales", count: materiales.length },
            { key: "movimientos", label: "Movimientos", count: movimientos.length },
          ]}
          active={tab}
          onChange={setTab}
        />
        {bajosMinimo > 0 && (
          <div className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-xl border border-red-100">
            <AlertTriangle className="w-4 h-4" />
            {bajosMinimo} {bajosMinimo === 1 ? "material bajo" : "materiales bajo"} el mínimo
          </div>
        )}
      </div>

      {tab === "materiales" ? (
        <DataTable data={materiales} columns={materialColumns} />
      ) : (
        <DataTable data={movimientos} columns={movimientoColumns} />
      )}
    </div>
  )
}
