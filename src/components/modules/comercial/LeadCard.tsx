"use client"

import { Draggable } from "@hello-pangea/dnd"
import Link from "next/link"
import { Building2, Phone } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import type { Lead } from "@/types"

interface LeadCardProps {
  lead: Lead
  index: number
}

export default function LeadCard({ lead, index }: LeadCardProps) {
  return (
    <Draggable draggableId={lead.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            bg-white rounded-xl border border-brand-primary/10 p-4 cursor-grab
            ${snapshot.isDragging ? "shadow-xl rotate-1 scale-105 border-brand-accent" : "shadow-sm hover:shadow-md"}
            transition
          `}
        >
          <Link href={`/comercial/${lead.id}`} onClick={(e) => snapshot.isDragging && e.preventDefault()}>
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <div className="font-bold text-brand-primary text-sm leading-tight">{lead.empresa}</div>
                  <div className="text-brand-primary/50 text-xs">{lead.contacto}</div>
                </div>
              </div>
            </div>
            <div className="text-brand-accent font-extrabold text-base">{formatCurrency(lead.valor)}</div>
            <div className="flex items-center gap-1 mt-2 text-brand-primary/40 text-xs">
              <Phone className="w-3 h-3" />
              {lead.telefono}
            </div>
          </Link>
        </div>
      )}
    </Draggable>
  )
}
