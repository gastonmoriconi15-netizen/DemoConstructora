"use client"

import { useState } from "react"
import { FileText, Download, FolderOpen } from "lucide-react"
import TabsBar from "@/components/ui/TabsBar"
import StatusBadge from "@/components/ui/StatusBadge"
import { initialDocumentos } from "@/data/documentos"
import { formatDate } from "@/lib/utils"
import type { DocumentoTipo } from "@/types"

const tipoConfig: Record<string, { label: string; color: string }> = {
  contrato: { label: "Contrato", color: "bg-blue-100 text-blue-700" },
  presupuesto: { label: "Presupuesto", color: "bg-amber-100 text-amber-700" },
  plano: { label: "Plano", color: "bg-purple-100 text-purple-700" },
  certificado: { label: "Certificado", color: "bg-green-100 text-green-700" },
  acta: { label: "Acta", color: "bg-gray-100 text-gray-700" },
}

const tipoTabs = [
  { key: "todos", label: "Todos" },
  { key: "contrato", label: "Contratos" },
  { key: "presupuesto", label: "Presupuestos" },
  { key: "plano", label: "Planos" },
  { key: "certificado", label: "Certificados" },
  { key: "acta", label: "Actas" },
]

export default function DocumentosPage() {
  const [tipo, setTipo] = useState("todos")

  const filtered =
    tipo === "todos"
      ? initialDocumentos
      : initialDocumentos.filter((d) => d.tipo === (tipo as DocumentoTipo))

  const tabs = tipoTabs.map((t) => ({
    ...t,
    count:
      t.key === "todos"
        ? initialDocumentos.length
        : initialDocumentos.filter((d) => d.tipo === t.key).length,
  }))

  // Group by tipo for summary
  const resumen = Object.entries(tipoConfig).map(([key, conf]) => ({
    tipo: key,
    label: conf.label,
    color: conf.color,
    count: initialDocumentos.filter((d) => d.tipo === key).length,
  }))

  return (
    <div className="space-y-6">
      {/* Summary pills */}
      <div className="flex flex-wrap gap-3">
        {resumen.map((r) => (
          <button
            key={r.tipo}
            onClick={() => setTipo(r.tipo)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition ${
              tipo === r.tipo
                ? "border-brand-accent bg-brand-accent/10 shadow-sm"
                : "border-brand-primary/10 bg-white hover:border-brand-accent/30"
            }`}
          >
            <span className={`text-xs font-bold rounded-full px-2 py-0.5 ${r.color}`}>
              {r.label}
            </span>
            <span className="text-sm font-bold text-brand-primary">{r.count}</span>
          </button>
        ))}
      </div>

      <TabsBar tabs={tabs} active={tipo} onChange={setTipo} />

      {/* Document list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-brand-primary/30">
          <FolderOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Sin documentos en esta categoría</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((doc) => {
            const conf = tipoConfig[doc.tipo] ?? {
              label: doc.tipo,
              color: "bg-gray-100 text-gray-700",
            }
            return (
              <div
                key={doc.id}
                className="flex items-center gap-4 p-4 rounded-2xl border border-brand-primary/10 bg-white shadow-sm hover:shadow-md hover:border-brand-accent/20 transition cursor-pointer"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-brand-primary/40" />
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className={`text-xs rounded-full px-2 py-0.5 font-semibold ${conf.color}`}
                    >
                      {conf.label}
                    </span>
                    <span className="font-semibold text-brand-primary text-sm truncate">
                      {doc.titulo}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-brand-primary/40 flex-wrap">
                    {doc.obraNombre && (
                      <span className="truncate max-w-[200px]">📐 {doc.obraNombre}</span>
                    )}
                    {doc.cliente && <span>👤 {doc.cliente}</span>}
                    <span>📅 {formatDate(doc.fecha)}</span>
                    <span>💾 {doc.tamanio}</span>
                    <span className="font-mono">{doc.version}</span>
                    <span>Por {doc.responsable}</span>
                  </div>
                </div>

                {/* Estado + download */}
                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={doc.estado} />
                  <button
                    className="w-8 h-8 rounded-lg bg-brand-bg hover:bg-brand-accent/10 flex items-center justify-center text-brand-primary/40 hover:text-brand-accent transition"
                    title="Descargar"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
