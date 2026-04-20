import { create } from "zustand"
import type { Lead, LeadEstado, Nota } from "@/types"
import { initialLeads } from "@/data/leads"

interface CrmState {
  leads: Lead[]
  moveLead: (id: string, estado: LeadEstado) => void
  addNota: (id: string, texto: string) => void
}

export const useCrmStore = create<CrmState>((set) => ({
  leads: initialLeads,
  moveLead: (id, estado) =>
    set((s) => ({ leads: s.leads.map((l) => (l.id === id ? { ...l, estado } : l)) })),
  addNota: (id, texto) =>
    set((s) => ({
      leads: s.leads.map((l) =>
        l.id === id
          ? {
              ...l,
              notas: [
                ...l.notas,
                { id: `n-${Date.now()}`, texto, fecha: new Date().toISOString().split("T")[0], autor: "Usuario Demo" },
              ],
            }
          : l
      ),
    })),
}))
