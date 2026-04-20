import { create } from "zustand"
import type { Material, MovimientoStock, MovimientoTipo } from "@/types"
import { initialMateriales, initialMovimientos } from "@/data/materiales"

interface StockState {
  materiales: Material[]
  movimientos: MovimientoStock[]
  registrarMovimiento: (mov: Omit<MovimientoStock, "id">) => void
}

export const useStockStore = create<StockState>((set) => ({
  materiales: initialMateriales,
  movimientos: initialMovimientos,
  registrarMovimiento: (mov) =>
    set((s) => {
      const id = `mov-${Date.now()}`
      const delta = mov.tipo === "entrada" ? mov.cantidad : -mov.cantidad
      return {
        movimientos: [{ ...mov, id }, ...s.movimientos],
        materiales: s.materiales.map((m) =>
          m.id === mov.materialId ? { ...m, stockActual: m.stockActual + delta } : m
        ),
      }
    }),
}))
