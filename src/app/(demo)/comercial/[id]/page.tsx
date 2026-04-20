"use client"

import { use, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Building2, Phone, Mail, MessageSquare, Send } from "lucide-react"
import StatusBadge from "@/components/ui/StatusBadge"
import { useCrmStore } from "@/store/useCrmStore"
import { initialCotizaciones } from "@/data/cotizaciones"
import { formatCurrency, formatDate } from "@/lib/utils"

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { leads, addNota } = useCrmStore()
  const lead = leads.find((l) => l.id === id)
  const [nuevaNota, setNuevaNota] = useState("")

  if (!lead) {
    return (
      <div className="text-center py-16 text-brand-primary/40">
        <p className="text-lg font-bold">Lead no encontrado</p>
        <Link href="/comercial" className="text-brand-accent hover:underline text-sm mt-2 inline-block">
          ← Volver a Comercial
        </Link>
      </div>
    )
  }

  const cotizaciones = initialCotizaciones.filter((c) => c.leadId === id || c.clienteId === lead.id)

  function handleAddNota() {
    if (!nuevaNota.trim()) return
    addNota(id, nuevaNota.trim())
    setNuevaNota("")
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/comercial" className="inline-flex items-center gap-2 text-brand-primary/50 hover:text-brand-primary text-sm font-semibold transition">
        <ArrowLeft className="w-4 h-4" />
        Volver a Comercial
      </Link>

      {/* Header */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white p-6 shadow-lg shadow-brand-primary/5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-6 h-6 text-brand-accent" />
            </div>
            <div>
              <h2 className="font-extrabold text-brand-primary text-xl">{lead.empresa}</h2>
              <p className="text-brand-primary/50 text-sm">{lead.contacto}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold tracking-wider uppercase text-brand-primary/40 mb-1">Valor estimado</div>
            <div className="font-extrabold text-brand-accent text-2xl">{formatCurrency(lead.valor)}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <StatusBadge status={lead.estado} />
          <span className="text-xs text-brand-primary/40">Origen: {lead.origen}</span>
          <span className="text-xs text-brand-primary/40">Creado: {formatDate(lead.fechaCreacion)}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm text-brand-primary/60">
            <Phone className="w-4 h-4 text-brand-accent" />
            {lead.telefono}
          </div>
          <div className="flex items-center gap-2 text-sm text-brand-primary/60">
            <Mail className="w-4 h-4 text-brand-accent" />
            {lead.email}
          </div>
        </div>
      </div>

      {/* Notas */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
        <h3 className="font-extrabold text-brand-primary mb-4 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-brand-accent" />
          Notas ({lead.notas.length})
        </h3>

        <div className="space-y-3 mb-5">
          {lead.notas.map((nota) => (
            <div key={nota.id} className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-primary font-bold text-xs flex-shrink-0 mt-0.5">
                {nota.autor[0]}
              </div>
              <div className="flex-1 bg-brand-bg rounded-xl p-3">
                <p className="text-sm text-brand-primary/80">{nota.texto}</p>
                <p className="text-xs text-brand-primary/40 mt-1">{nota.autor} · {formatDate(nota.fecha)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            value={nuevaNota}
            onChange={(e) => setNuevaNota(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddNota()}
            placeholder="Agregar nota..."
            className="flex-1 rounded-xl border border-brand-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
          <button
            onClick={handleAddNota}
            disabled={!nuevaNota.trim()}
            className="bg-brand-accent text-brand-primary rounded-xl px-4 py-2 font-bold transition hover:brightness-95 disabled:opacity-40 flex items-center gap-2 text-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cotizaciones relacionadas */}
      {cotizaciones.length > 0 && (
        <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
          <h3 className="font-extrabold text-brand-primary mb-4">Cotizaciones relacionadas</h3>
          <div className="space-y-2">
            {cotizaciones.map((cot) => (
              <div key={cot.id} className="flex items-center justify-between p-3 rounded-xl bg-brand-bg">
                <div>
                  <span className="font-mono font-bold text-brand-accent text-sm">{cot.numero}</span>
                  <span className="text-brand-primary/50 text-xs ml-3">{formatDate(cot.fechaCreacion)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={cot.estado} />
                  <span className="font-bold text-brand-primary text-sm">{formatCurrency(cot.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
