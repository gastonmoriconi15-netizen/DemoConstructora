import { create } from "zustand"
import type { Empleado } from "@/types"
import { initialEmpleados } from "@/data/empleados"

interface RrhhState {
  empleados: Empleado[]
  asignarObra: (empleadoId: string, obraId: string, obraNombre: string) => void
}

export const useRrhhStore = create<RrhhState>((set) => ({
  empleados: initialEmpleados,
  asignarObra: (empleadoId, obraId, obraNombre) =>
    set((s) => ({
      empleados: s.empleados.map((e) =>
        e.id === empleadoId ? { ...e, obraAsignadaId: obraId, obraAsignada: obraNombre } : e
      ),
    })),
}))
