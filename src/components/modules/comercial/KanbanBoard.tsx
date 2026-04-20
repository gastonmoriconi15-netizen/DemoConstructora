"use client"

import { DragDropContext, type DropResult } from "@hello-pangea/dnd"
import KanbanColumn from "./KanbanColumn"
import type { LeadEstado } from "@/types"
import { useCrmStore } from "@/store/useCrmStore"

const columns: LeadEstado[] = ["nuevo", "contactado", "cotizado", "ganado", "perdido"]

export default function KanbanBoard() {
  const { leads, moveLead } = useCrmStore()

  function onDragEnd(result: DropResult) {
    if (!result.destination) return
    const { draggableId, destination } = result
    moveLead(draggableId, destination.droppableId as LeadEstado)
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((estado) => (
          <KanbanColumn
            key={estado}
            estado={estado}
            leads={leads.filter((l) => l.estado === estado)}
          />
        ))}
      </div>
    </DragDropContext>
  )
}
