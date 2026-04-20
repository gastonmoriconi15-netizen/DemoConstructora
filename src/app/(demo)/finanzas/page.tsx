"use client"

import { useState } from "react"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"
import DataTable, { type Column } from "@/components/ui/DataTable"
import StatusBadge from "@/components/ui/StatusBadge"
import Modal from "@/components/ui/Modal"
import TabsBar from "@/components/ui/TabsBar"
import { useFinanzasStore } from "@/store/useFinanzasStore"
import { formatCurrency, formatDate } from "@/lib/utils"
import type { Cuota } from "@/types"

export default function FinanzasPage() {
  const { cuotas, registrarPago } = useFinanzasStore()
  const [tab, setTab] = useState("todas")
  const [pagarId, setPagarId] = useState<string | null>(null)

  const totals = cuotas.reduce(
    (acc, c) => {
      if (c.estado === "pagada") acc.cobrado += c.monto
      if (c.estado === "pendiente") acc.pendiente += c.monto
      if (c.estado === "vencida") acc.vencido += c.monto
      return acc
    },
    { cobrado: 0, pendiente: 0, vencido: 0 }
  )

  const filtered = tab === "todas" ? cuotas : cuotas.filter((c) => c.estado === tab)
  const cuotaAPagar = cuotas.find((c) => c.id === pagarId)

  const tabs = [
    { key: "todas", label: "Todas", count: cuotas.length },
    { key: "pendiente", label: "Pendientes", count: cuotas.filter((c) => c.estado === "pendiente").length },
    { key: "vencida", label: "Vencidas", count: cuotas.filter((c) => c.estado === "vencida").length },
    { key: "pagada", label: "Cobradas", count: cuotas.filter((c) => c.estado === "pagada").length },
  ]

  const columns: Column<Cuota>[] = [
    { key: "descripcion", header: "Descripción", render: (r) => <span className="font-semibold text-sm">{r.descripcion}</span> },
    { key: "obra", header: "Obra", render: (r) => <span className="text-xs text-brand-primary/60">{r.obra}</span> },
    { key: "cliente", header: "Cliente", render: (r) => <span className="text-xs">{r.cliente}</span> },
    { key: "monto", header: "Monto", render: (r) => <span className="font-bold">{formatCurrency(r.monto)}</span> },
    { key: "fechaVencimiento", header: "Vencimiento", render: (r) => <span className="text-xs text-brand-primary/60 font-mono">{formatDate(r.fechaVencimiento)}</span> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    {
      key: "acciones", header: "",
      render: (r) =>
        r.estado !== "pagada" ? (
          <button
            onClick={() => setPagarId(r.id)}
            className="text-xs font-bold text-brand-accent hover:underline"
          >
            Registrar pago
          </button>
        ) : (
          <span className="text-xs text-green-600 font-semibold">{r.fechaPago ? formatDate(r.fechaPago) : "—"}</span>
        ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-xs font-bold tracking-wider uppercase text-green-600">Cobrado</span>
          </div>
          <div className="text-2xl font-extrabold text-green-700">{formatCurrency(totals.cobrado)}</div>
        </div>
        <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
            <span className="text-xs font-bold tracking-wider uppercase text-yellow-600">Pendiente</span>
          </div>
          <div className="text-2xl font-extrabold text-yellow-700">{formatCurrency(totals.pendiente)}</div>
        </div>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-xs font-bold tracking-wider uppercase text-red-600">Vencido</span>
          </div>
          <div className="text-2xl font-extrabold text-red-700">{formatCurrency(totals.vencido)}</div>
        </div>
      </div>

      <TabsBar tabs={tabs} active={tab} onChange={setTab} />

      <DataTable data={filtered} columns={columns} />

      {/* Modal pago */}
      <Modal open={!!pagarId} onClose={() => setPagarId(null)} title="Registrar pago">
        {cuotaAPagar && (
          <div className="space-y-4">
            <div className="bg-brand-bg rounded-xl p-4 space-y-2">
              <div className="text-sm"><span className="font-bold text-brand-primary">Obra:</span> <span className="text-brand-primary/70">{cuotaAPagar.obra}</span></div>
              <div className="text-sm"><span className="font-bold text-brand-primary">Cliente:</span> <span className="text-brand-primary/70">{cuotaAPagar.cliente}</span></div>
              <div className="text-sm"><span className="font-bold text-brand-primary">Descripción:</span> <span className="text-brand-primary/70">{cuotaAPagar.descripcion}</span></div>
              <div className="text-xl font-extrabold text-brand-accent">{formatCurrency(cuotaAPagar.monto)}</div>
            </div>
            <p className="text-brand-primary/60 text-sm">¿Confirmar el registro del pago con fecha de hoy?</p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setPagarId(null)}
                className="flex-1 border border-brand-primary/20 rounded-xl px-4 py-2.5 text-brand-primary/70 font-semibold text-sm hover:bg-brand-bg transition"
              >
                Cancelar
              </button>
              <button
                onClick={() => { registrarPago(cuotaAPagar.id); setPagarId(null) }}
                className="flex-1 bg-brand-accent text-brand-primary rounded-xl px-4 py-2.5 font-bold text-sm transition hover:brightness-95"
              >
                Confirmar pago
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
