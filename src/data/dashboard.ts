import type { DashboardKpi, Actividad, Alerta } from "@/types"

export const kpis: DashboardKpi[] = [
  { label: "Rentabilidad Promedio", value: "21.4%", delta: "+1.6% vs trimestre anterior", positive: true, icon: "TrendingUp", sublabel: "sobre presupuesto de venta" },
  { label: "Obras en Riesgo", value: "2", delta: "atraso + sobrecosto", positive: false, icon: "AlertTriangle", sublabel: "de 4 obras activas" },
  { label: "Pipeline CRM", value: "$38.6M", delta: "6 oportunidades", positive: true, icon: "Users", sublabel: "valor cotizaciones activas" },
  { label: "Pendiente de Cobro", value: "$13.2M", delta: "2 cuotas vencidas", positive: false, icon: "DollarSign", sublabel: "incluye vencidas" },
]

export const actividades: Actividad[] = [
  { id: "act-1", tipo: "obra", descripcion: "Subestación Zona Norte alcanzó 65% de avance (adelantada)", fecha: "2025-04-18", icon: "HardHat" },
  { id: "act-2", tipo: "cotizacion", descripcion: "COT-2025-006 enviada a Petroq SA por $14.9M", fecha: "2025-04-16", icon: "FileText" },
  { id: "act-3", tipo: "cobro", descripcion: "Pago recibido de Metales del Sur SA — $3.1M", fecha: "2025-04-14", icon: "DollarSign" },
  { id: "act-4", tipo: "stock", descripcion: "Ingreso de 2 bombas centrífugas 15HP (OC-019)", fecha: "2025-04-12", icon: "Package" },
  { id: "act-5", tipo: "lead", descripcion: "Nuevo lead: Hospital Regional Neuquén ($9.1M)", fecha: "2025-04-08", icon: "Users" },
  { id: "act-6", tipo: "obra", descripcion: "Red Cloacal Cipolletti: alerta retraso 19 días", fecha: "2025-04-06", icon: "HardHat" },
  { id: "act-7", tipo: "stock", descripcion: "Stock crítico: Arnés de Seguridad bajo mínimo", fecha: "2025-04-01", icon: "Package" },
]

export const alertas: Alerta[] = [
  { id: "al-1", tipo: "danger", mensaje: "Cuota vencida: QuímiCo SA — $4.1M (48 días de atraso)" },
  { id: "al-2", tipo: "danger", mensaje: "Cuota vencida: Municipalidad Cipolletti — $2.9M (9 días)" },
  { id: "al-3", tipo: "danger", mensaje: "Obra atrasada 19 días: Red Cloacal Barrio Los Álamos" },
  { id: "al-4", tipo: "warning", mensaje: "Sobrecosto en materiales: Hidroneumática Planta Química (+27%)" },
  { id: "al-5", tipo: "warning", mensaje: "Stock crítico: Arnés de Seguridad — 3 u (mínimo: 5)" },
  { id: "al-6", tipo: "warning", mensaje: "Material faltante: Transformador 250kVA para Subestación Norte" },
]

export const datosIngresos = [
  { mes: "Nov", ingresos: 4200000, egresos: 2800000 },
  { mes: "Dic", ingresos: 5800000, egresos: 3100000 },
  { mes: "Ene", ingresos: 3900000, egresos: 2600000 },
  { mes: "Feb", ingresos: 7200000, egresos: 4200000 },
  { mes: "Mar", ingresos: 6100000, egresos: 3800000 },
  { mes: "Abr", ingresos: 8500000, egresos: 5100000 },
]

export const datosObrasDonut = [
  { name: "En ejecución", value: 3, color: "#f59e0b" },
  { name: "Planificación", value: 1, color: "#3b82f6" },
  { name: "Pausadas", value: 1, color: "#ef4444" },
  { name: "Finalizadas", value: 1, color: "#22c55e" },
]

export const flujoBusiness = [
  { etapa: "Leads", icono: "Users", cantidad: 6, valor: 66600000, color: "#6366f1" },
  { etapa: "Cotizaciones", icono: "FileText", cantidad: 6, valor: 47528840, color: "#f59e0b" },
  { etapa: "Obras activas", icono: "HardHat", cantidad: 4, valor: 34400000, color: "#3b82f6" },
  { etapa: "Cobrado", icono: "DollarSign", cantidad: null as null, valor: 21700000, color: "#22c55e" },
]

export const rentabilidadPorObra = [
  { nombre: "Subestación Norte", pct: 21.6, enRiesgo: false },
  { nombre: "Hidroneumática", pct: 12.2, enRiesgo: true },
  { nombre: "Red Cloacal", pct: 20.7, enRiesgo: true },
  { nombre: "Galpón Industrial", pct: 23.5, enRiesgo: false },
  { nombre: "Contrafuego Torre", pct: 22.0, enRiesgo: false },
  { nombre: "Línea MT", pct: 19.6, enRiesgo: true },
]
