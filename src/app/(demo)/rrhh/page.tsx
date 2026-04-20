"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import DataTable, { type Column } from "@/components/ui/DataTable"
import StatusBadge from "@/components/ui/StatusBadge"
import TabsBar from "@/components/ui/TabsBar"
import { useRrhhStore } from "@/store/useRrhhStore"
import { formatCurrency } from "@/lib/utils"
import type { Empleado } from "@/types"

export default function RrhhPage() {
  const { empleados } = useRrhhStore()
  const [tab, setTab] = useState("todos")

  const filtered =
    tab === "todos" ? empleados :
    tab === "planta" ? empleados.filter((e) => e.tipo === "planta") :
    empleados.filter((e) => e.tipo === "subcontratado")

  const tabs = [
    { key: "todos", label: "Todos", count: empleados.length },
    { key: "planta", label: "Planta", count: empleados.filter((e) => e.tipo === "planta").length },
    { key: "subcontratado", label: "Subcontratados", count: empleados.filter((e) => e.tipo === "subcontratado").length },
  ]

  const columns: Column<Empleado>[] = [
    {
      key: "nombre", header: "Empleado",
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-primary font-extrabold text-xs flex-shrink-0">
            {r.nombre[0]}{r.apellido[0]}
          </div>
          <div>
            <div className="font-semibold text-brand-primary text-sm">{r.nombre} {r.apellido}</div>
            <div className="text-brand-primary/40 text-xs font-mono">DNI {r.dni}</div>
          </div>
        </div>
      ),
    },
    { key: "tipo", header: "Tipo", render: (r) => <StatusBadge status={r.tipo} /> },
    {
      key: "rol", header: "Rol",
      render: (r) => (
        <span className="text-sm capitalize text-brand-primary/70">{r.rol}</span>
      ),
    },
    {
      key: "obraAsignada", header: "Obra Asignada",
      render: (r) => (
        <span className="text-xs text-brand-primary/60">{r.obraAsignada ?? <span className="text-brand-primary/30">Sin asignar</span>}</span>
      ),
    },
    { key: "jornal", header: "Jornal", render: (r) => <span className="font-bold text-sm">{formatCurrency(r.jornal)}</span> },
    { key: "email", header: "Email", render: (r) => <span className="text-xs text-brand-primary/50">{r.email}</span> },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <TabsBar tabs={tabs} active={tab} onChange={setTab} />
        <button className="bg-brand-accent text-brand-primary rounded-xl px-4 py-2.5 font-bold text-sm transition hover:brightness-95 flex items-center gap-2">
          <UserPlus className="w-4 h-4" />
          Agregar Empleado
        </button>
      </div>

      <DataTable data={filtered} columns={columns} />
    </div>
  )
}
