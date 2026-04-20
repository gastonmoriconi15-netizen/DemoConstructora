import { create } from "zustand"
import type { Cuota } from "@/types"
import { initialCuotas } from "@/data/cuotas"

interface FinanzasState {
  cuotas: Cuota[]
  registrarPago: (id: string) => void
}

export const useFinanzasStore = create<FinanzasState>((set) => ({
  cuotas: initialCuotas,
  registrarPago: (id) =>
    set((s) => ({
      cuotas: s.cuotas.map((c) =>
        c.id === id ? { ...c, estado: "pagada", fechaPago: new Date().toISOString().split("T")[0] } : c
      ),
    })),
}))
