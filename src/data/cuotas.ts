import type { Cuota } from "@/types"

export const initialCuotas: Cuota[] = [
  { id: "cuota-1", obraId: "obra-1", obra: "Subestación Eléctrica Zona Industrial Norte", cliente: "Metales del Sur SA", monto: 3125000, fechaVencimiento: "2025-02-10", fechaPago: "2025-02-08", estado: "pagada", descripcion: "Anticipo 25% - Inicio de obra" },
  { id: "cuota-2", obraId: "obra-1", obra: "Subestación Eléctrica Zona Industrial Norte", cliente: "Metales del Sur SA", monto: 3125000, fechaVencimiento: "2025-03-31", fechaPago: "2025-04-02", estado: "pagada", descripcion: "Cuota 2 - Avance 30%" },
  { id: "cuota-3", obraId: "obra-1", obra: "Subestación Eléctrica Zona Industrial Norte", cliente: "Metales del Sur SA", monto: 3125000, fechaVencimiento: "2025-05-15", estado: "pendiente", descripcion: "Cuota 3 - Avance 60%" },
  { id: "cuota-4", obraId: "obra-1", obra: "Subestación Eléctrica Zona Industrial Norte", cliente: "Metales del Sur SA", monto: 3125000, fechaVencimiento: "2025-06-30", estado: "pendiente", descripcion: "Cuota final - Recepción provisoria" },
  { id: "cuota-5", obraId: "obra-2", obra: "Instalación Hidroneumática Planta Química", cliente: "QuímiCo SA", monto: 2050000, fechaVencimiento: "2025-03-15", fechaPago: "2025-03-14", estado: "pagada", descripcion: "Anticipo 25%" },
  { id: "cuota-6", obraId: "obra-2", obra: "Instalación Hidroneumática Planta Química", cliente: "QuímiCo SA", monto: 2050000, fechaVencimiento: "2025-04-30", estado: "pendiente", descripcion: "Cuota 2 - Avance 40%" },
  { id: "cuota-7", obraId: "obra-2", obra: "Instalación Hidroneumática Planta Química", cliente: "QuímiCo SA", monto: 4100000, fechaVencimiento: "2025-03-01", estado: "vencida", descripcion: "Cuota adicional equipos especiales" },
  { id: "cuota-8", obraId: "obra-3", obra: "Red Cloacal y Pluvial Barrio Los Álamos", cliente: "Municipalidad de Cipolletti", monto: 1450000, fechaVencimiento: "2024-11-01", fechaPago: "2024-11-05", estado: "pagada", descripcion: "Anticipo obra" },
  { id: "cuota-9", obraId: "obra-3", obra: "Red Cloacal y Pluvial Barrio Los Álamos", cliente: "Municipalidad de Cipolletti", monto: 1450000, fechaVencimiento: "2025-01-31", fechaPago: "2025-02-10", estado: "pagada", descripcion: "Cuota 2 - Avance 50%" },
  { id: "cuota-10", obraId: "obra-3", obra: "Red Cloacal y Pluvial Barrio Los Álamos", cliente: "Municipalidad de Cipolletti", monto: 2900000, fechaVencimiento: "2025-04-10", estado: "vencida", descripcion: "Cuota 3 - Avance 80%" },
  { id: "cuota-11", obraId: "obra-5", obra: "Sistema Bomba Contrafuego Torre Norte", cliente: "Desarrollos Patagónicos SRL", monto: 4100000, fechaVencimiento: "2024-12-31", fechaPago: "2025-01-05", estado: "pagada", descripcion: "Pago total - Recepción definitiva" },
  { id: "cuota-12", obraId: "obra-6", obra: "Tendido Línea MT 13.2kV Acceso Sur", cliente: "EPEN", monto: 2425000, fechaVencimiento: "2025-01-31", fechaPago: "2025-02-01", estado: "pagada", descripcion: "Anticipo 25%" },
]
