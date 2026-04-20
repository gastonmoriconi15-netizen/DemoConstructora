"use client"

import { use, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft, MapPin, User, Calendar, Clock,
  AlertTriangle, CheckCircle, FileText, Download
} from "lucide-react"
import StatusBadge from "@/components/ui/StatusBadge"
import ProgressBar from "@/components/ui/ProgressBar"
import TabsBar from "@/components/ui/TabsBar"
import CostosPanel from "@/components/modules/obras/CostosPanel"
import MaterialesPanel from "@/components/modules/obras/MaterialesPanel"
import FinancieroPanel from "@/components/modules/obras/FinancieroPanel"
import { useObrasStore } from "@/store/useObrasStore"
import { useRrhhStore } from "@/store/useRrhhStore"
import { useFinanzasStore } from "@/store/useFinanzasStore"
import { initialDocumentos } from "@/data/documentos"
import { formatCurrency, formatDate } from "@/lib/utils"

const tabs = [
  { key: "resumen", label: "Resumen" },
  { key: "costos", label: "Costos" },
  { key: "materiales", label: "Materiales" },
  { key: "personal", label: "Personal" },
  { key: "financiero", label: "Financiero" },
  { key: "documentos", label: "Documentos" },
]

const docTipoConfig: Record<string, { label: string; color: string }> = {
  contrato: { label: "Contrato", color: "bg-blue-100 text-blue-700" },
  presupuesto: { label: "Presupuesto", color: "bg-amber-100 text-amber-700" },
  plano: { label: "Plano", color: "bg-purple-100 text-purple-700" },
  certificado: { label: "Certificado", color: "bg-green-100 text-green-700" },
  acta: { label: "Acta", color: "bg-gray-100 text-gray-700" },
}

export default function ObraDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { obras } = useObrasStore()
  const { empleados } = useRrhhStore()
  const { cuotas } = useFinanzasStore()
  const [tab, setTab] = useState("resumen")

  const obra = obras.find((o) => o.id === id)

  if (!obra) {
    return (
      <div className="text-center py-16 text-brand-primary/40">
        <p className="text-lg font-bold">Obra no encontrada</p>
        <Link href="/obras" className="text-brand-accent hover:underline text-sm mt-2 inline-block">
          ← Volver a Obras
        </Link>
      </div>
    )
  }

  const asignados = empleados.filter((e) => obra.personalAsignado.includes(e.id))
  const cuotasObra = cuotas.filter((c) => c.obraId === obra.id)
  const docsObra = initialDocumentos.filter((d) => d.obraId === obra.id)
  const diasRestantes = obra.duracionEstimadaDias - obra.diasTranscurridos
  const facturacionPct = obra.presupuesto > 0 ? Math.round((obra.facturado / obra.presupuesto) * 100) : 0

  return (
    <div className="max-w-5xl space-y-5">
      {/* Back + header */}
      <Link href="/obras" className="inline-flex items-center gap-2 text-brand-primary/50 hover:text-brand-primary text-sm font-semibold transition">
        <ArrowLeft className="w-4 h-4" />
        Volver a Obras
      </Link>

      {/* Hero card */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white p-6 shadow-lg shadow-brand-primary/5">
        <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <StatusBadge status={obra.estado} />
              {obra.enRiesgo && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 border border-red-100 rounded-full px-2.5 py-0.5">
                  <AlertTriangle className="w-3 h-3" />
                  En riesgo
                </span>
              )}
              {obra.atrasoDias > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100 rounded-full px-2.5 py-0.5">
                  <Clock className="w-3 h-3" />
                  {obra.atrasoDias} días de atraso
                </span>
              )}
            </div>
            <h2 className="font-extrabold text-brand-primary text-xl mb-1 leading-snug">{obra.nombre}</h2>
            <p className="text-brand-primary/50 text-sm">{obra.descripcion}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs font-bold tracking-wider uppercase text-brand-primary/40 mb-1">Presupuesto</div>
            <div className="text-2xl font-extrabold text-brand-primary">{formatCurrency(obra.presupuesto)}</div>
          </div>
        </div>

        {/* Quick info grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
          <div className="flex items-center gap-2 text-xs text-brand-primary/60">
            <User className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
            <div><span className="font-semibold block text-brand-primary">{obra.cliente}</span><span>Cliente</span></div>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-primary/60">
            <MapPin className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
            <div><span className="font-semibold block text-brand-primary truncate">{obra.ubicacion.split(",")[0]}</span><span>Ubicación</span></div>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-primary/60">
            <Calendar className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
            <div><span className="font-semibold block text-brand-primary">{formatDate(obra.fechaEntrega)}</span><span>Fecha entrega</span></div>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-primary/60">
            <Clock className="w-3.5 h-3.5 text-brand-accent flex-shrink-0" />
            <div>
              <span className={`font-semibold block ${diasRestantes < 30 && diasRestantes > 0 ? "text-amber-600" : "text-brand-primary"}`}>
                {diasRestantes > 0 ? `${diasRestantes} días` : obra.estado === "finalizada" ? "Finalizada" : "Vencida"}
              </span>
              <span>Días restantes</span>
            </div>
          </div>
        </div>

        {/* Progress bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50">Avance de obra</span>
              <span className="text-sm font-extrabold text-brand-accent">{obra.avance}%</span>
            </div>
            <ProgressBar value={obra.avance} showLabel={false} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary/50">Facturación</span>
              <span className="text-sm font-extrabold text-green-600">{facturacionPct}%</span>
            </div>
            <ProgressBar value={facturacionPct} showLabel={false} color="bg-green-500" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <TabsBar tabs={tabs} active={tab} onChange={setTab} />

      {/* Tab content */}
      {tab === "resumen" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Responsable</div>
            <div className="font-bold text-brand-primary">{obra.responsable}</div>
          </div>
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Personal asignado</div>
            <div className="font-bold text-brand-primary">{asignados.length} personas</div>
          </div>
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Facturado</div>
            <div className="font-bold text-green-600">{formatCurrency(obra.facturado)}</div>
          </div>
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Inicio real</div>
            <div className="font-bold text-brand-primary">{formatDate(obra.fechaInicioReal)}</div>
          </div>
          <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Días transcurridos</div>
            <div className="font-bold text-brand-primary">{obra.diasTranscurridos} / {obra.duracionEstimadaDias}</div>
          </div>
          <div className={`rounded-2xl border p-5 shadow-sm ${obra.atrasoDias > 0 ? "bg-red-50 border-red-100" : "bg-green-50 border-green-100"}`}>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-primary/40 mb-1">Estado cronograma</div>
            <div className={`font-bold flex items-center gap-2 ${obra.atrasoDias > 0 ? "text-red-700" : "text-green-700"}`}>
              {obra.atrasoDias > 0 ? (
                <><AlertTriangle className="w-4 h-4" /> {obra.atrasoDias} días de atraso</>
              ) : (
                <><CheckCircle className="w-4 h-4" /> En tiempo</>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "costos" && (
        <CostosPanel costos={obra.costos} presupuesto={obra.presupuesto} />
      )}

      {tab === "materiales" && (
        <MaterialesPanel materiales={obra.materialesObra} />
      )}

      {tab === "personal" && (
        <div>
          <h3 className="font-extrabold text-brand-primary mb-4">Personal asignado ({asignados.length})</h3>
          {asignados.length === 0 ? (
            <p className="text-brand-primary/40 text-sm py-8 text-center">Sin personal asignado</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {asignados.map((emp) => (
                <div key={emp.id} className="flex items-center gap-3 p-4 rounded-2xl border border-brand-primary/10 bg-white shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-primary font-extrabold text-sm flex-shrink-0">
                    {emp.nombre[0]}{emp.apellido[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-brand-primary">{emp.nombre} {emp.apellido}</div>
                    <div className="text-brand-primary/50 text-xs capitalize">{emp.rol} · {emp.tipo}</div>
                    <div className="text-brand-primary/40 text-xs">{emp.telefono}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-brand-primary/40 mb-0.5">Jornal</div>
                    <div className="font-bold text-sm text-brand-primary">{formatCurrency(emp.jornal)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {asignados.length > 0 && (
            <div className="mt-4 px-5 py-3 rounded-2xl bg-brand-primary/5 flex justify-between">
              <span className="text-sm font-bold text-brand-primary">Costo jornal diario estimado</span>
              <span className="font-extrabold text-brand-primary">{formatCurrency(asignados.reduce((s, e) => s + e.jornal, 0))}</span>
            </div>
          )}
        </div>
      )}

      {tab === "financiero" && (
        <FinancieroPanel
          cuotas={cuotasObra}
          presupuesto={obra.presupuesto}
          facturado={obra.facturado}
          costos={obra.costos}
        />
      )}

      {tab === "documentos" && (
        <div>
          <h3 className="font-extrabold text-brand-primary mb-4">Documentos ({docsObra.length})</h3>
          {docsObra.length === 0 ? (
            <div className="text-center py-8 text-brand-primary/30 text-sm">Sin documentos para esta obra</div>
          ) : (
            <div className="space-y-2">
              {docsObra.map((doc) => {
                const tipoConf = docTipoConfig[doc.tipo] ?? { label: doc.tipo, color: "bg-gray-100 text-gray-700" }
                return (
                  <div key={doc.id} className="flex items-center gap-4 p-4 rounded-2xl border border-brand-primary/10 bg-white shadow-sm hover:shadow-md transition">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/5 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-brand-primary/50" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-brand-primary text-sm truncate">{doc.titulo}</div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-xs rounded-full px-2 py-0.5 font-semibold ${tipoConf.color}`}>{tipoConf.label}</span>
                        <span className="text-xs text-brand-primary/40">{formatDate(doc.fecha)}</span>
                        <span className="text-xs text-brand-primary/40">{doc.tamanio}</span>
                        <span className="text-xs font-mono text-brand-primary/40">{doc.version}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <StatusBadge status={doc.estado} />
                      <button className="text-brand-primary/40 hover:text-brand-accent transition">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
