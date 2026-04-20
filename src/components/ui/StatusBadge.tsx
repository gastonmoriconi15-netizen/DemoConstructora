type Status =
  | "planificacion" | "en_ejecucion" | "pausada" | "finalizada"
  | "nuevo" | "contactado" | "cotizado" | "ganado" | "perdido"
  | "pendiente" | "pagada" | "vencida"
  | "borrador" | "enviada" | "aprobada" | "rechazada"
  | "planta" | "subcontratado"
  | "electrico" | "hidraulico" | "construccion" | "herramientas" | "seguridad"

const colorMap: Record<string, string> = {
  // Obras
  planificacion: "bg-blue-100 text-blue-700",
  en_ejecucion: "bg-amber-100 text-amber-700",
  pausada: "bg-orange-100 text-orange-700",
  finalizada: "bg-green-100 text-green-700",
  // CRM
  nuevo: "bg-sky-100 text-sky-700",
  contactado: "bg-purple-100 text-purple-700",
  cotizado: "bg-yellow-100 text-yellow-700",
  ganado: "bg-green-100 text-green-700",
  perdido: "bg-red-100 text-red-700",
  // Finanzas
  pendiente: "bg-yellow-100 text-yellow-700",
  pagada: "bg-green-100 text-green-700",
  vencida: "bg-red-100 text-red-700",
  // Cotizaciones
  borrador: "bg-gray-100 text-gray-700",
  enviada: "bg-blue-100 text-blue-700",
  aprobada: "bg-green-100 text-green-700",
  rechazada: "bg-red-100 text-red-700",
  // RRHH
  planta: "bg-indigo-100 text-indigo-700",
  subcontratado: "bg-orange-100 text-orange-700",
  // Stock
  electrico: "bg-yellow-100 text-yellow-700",
  hidraulico: "bg-blue-100 text-blue-700",
  construccion: "bg-stone-100 text-stone-700",
  herramientas: "bg-zinc-100 text-zinc-700",
  seguridad: "bg-red-100 text-red-700",
  // Documentos
  vigente: "bg-green-100 text-green-700",
  firmado: "bg-indigo-100 text-indigo-700",
}

const labelMap: Record<string, string> = {
  planificacion: "Planificación",
  en_ejecucion: "En ejecución",
  pausada: "Pausada",
  finalizada: "Finalizada",
  nuevo: "Nuevo",
  contactado: "Contactado",
  cotizado: "Cotizado",
  ganado: "Ganado",
  perdido: "Perdido",
  pendiente: "Pendiente",
  pagada: "Pagada",
  vencida: "Vencida",
  borrador: "Borrador",
  enviada: "Enviada",
  aprobada: "Aprobada",
  rechazada: "Rechazada",
  planta: "Planta",
  subcontratado: "Subcontratado",
  electrico: "Eléctrico",
  hidraulico: "Hidráulico",
  construccion: "Construcción",
  herramientas: "Herramientas",
  seguridad: "Seguridad",
  vigente: "Vigente",
  firmado: "Firmado",
}

export default function StatusBadge({ status }: { status: string }) {
  const color = colorMap[status] ?? "bg-gray-100 text-gray-700"
  const label = labelMap[status] ?? status
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${color}`}>
      {label}
    </span>
  )
}
