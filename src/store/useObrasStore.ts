import { create } from "zustand"
import type { Obra, ObraEstado } from "@/types"
import { initialObras } from "@/data/obras"

interface ObrasState {
  obras: Obra[]
  updateAvance: (id: string, avance: number) => void
  updateEstado: (id: string, estado: ObraEstado) => void
}

export const useObrasStore = create<ObrasState>((set) => ({
  obras: initialObras,
  updateAvance: (id, avance) =>
    set((s) => ({ obras: s.obras.map((o) => (o.id === id ? { ...o, avance } : o)) })),
  updateEstado: (id, estado) =>
    set((s) => ({ obras: s.obras.map((o) => (o.id === id ? { ...o, estado } : o)) })),
}))
