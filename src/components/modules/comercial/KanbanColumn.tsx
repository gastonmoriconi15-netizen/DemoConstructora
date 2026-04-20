"use client"

import { Droppable } from "@hello-pangea/dnd"
import LeadCard from "./LeadCard"
import type { Lead, LeadEstado } from "@/types"

const columnConfig: Record<LeadEstado, { label: string; color: string }> = {
  nuevo: { label: "Nuevo", color: "border-sky-400 text-sky-600" },
  contactado: { label: "Contactado", color: "border-purple-400 text-purple-600" },
  cotizado: { label: "Cotizado", color: "border-yellow-400 text-yellow-600" },
  ganado: { label: "Ganado", color: "border-green-400 text-green-600" },
  perdido: { label: "Perdido", color: "border-red-400 text-red-600" },
}

interface KanbanColumnProps {
  estado: LeadEstado
  leads: Lead[]
}

export default function KanbanColumn({ estado, leads }: KanbanColumnProps) {
  const { label, color } = columnConfig[estado]
  return (
    <div className="flex-shrink-0 w-64 flex flex-col gap-3">
      <div className={`flex items-center gap-2 border-l-4 pl-3 ${color}`}>
        <span className="font-bold text-sm">{label}</span>
        <span className="text-xs font-bold bg-brand-primary/10 text-brand-primary/60 rounded-full px-2 py-0.5">
          {leads.length}
        </span>
      </div>
      <Droppable droppableId={estado}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex flex-col gap-2 min-h-32 rounded-xl p-2 transition ${
              snapshot.isDraggingOver ? "bg-brand-accent/10" : "bg-brand-primary/5"
            }`}
          >
            {leads.map((lead, index) => (
              <LeadCard key={lead.id} lead={lead} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
