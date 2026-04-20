// ===== OBRAS =====
export type ObraEstado = "planificacion" | "en_ejecucion" | "pausada" | "finalizada"

export interface MaterialObra {
  materialId: string
  materialNombre: string
  codigo: string
  cantidadEstimada: number
  cantidadUsada: number
  unidad: string
  precioUnitario: number
  estadoStock: "ok" | "bajo" | "faltante"
}

export interface CostosObra {
  presupuestoMateriales: number
  costoRealMateriales: number
  presupuestoManoObra: number
  costoRealManoObra: number
  presupuestoIndirectos: number
  costoRealIndirectos: number
}

export interface Obra {
  id: string
  nombre: string
  cliente: string
  clienteId: string
  cotizacionId?: string
  estado: ObraEstado
  avance: number
  fechaInicio: string
  fechaInicioReal: string
  fechaEntrega: string
  duracionEstimadaDias: number
  diasTranscurridos: number
  atrasoDias: number
  enRiesgo: boolean
  presupuesto: number
  facturado: number
  ubicacion: string
  responsable: string
  descripcion: string
  personalAsignado: string[]
  costos: CostosObra
  materialesObra: MaterialObra[]
}

// ===== STOCK / MATERIALES =====
export type MaterialCategoria = "electrico" | "hidraulico" | "construccion" | "herramientas" | "seguridad"
export type MovimientoTipo = "entrada" | "salida" | "ajuste" | "reserva"

export interface Material {
  id: string
  codigo: string
  nombre: string
  categoria: MaterialCategoria
  stockActual: number
  stockMinimo: number
  unidad: string
  precioUnitario: number
  proveedor: string
}

export interface MovimientoStock {
  id: string
  materialId: string
  materialNombre: string
  tipo: MovimientoTipo
  cantidad: number
  obraId?: string
  obraNombre?: string
  fecha: string
  nota: string
}

// ===== CRM =====
export type LeadEstado = "nuevo" | "contactado" | "cotizado" | "ganado" | "perdido"

export interface Nota {
  id: string
  texto: string
  fecha: string
  autor: string
}

export interface Lead {
  id: string
  empresa: string
  contacto: string
  telefono: string
  email: string
  estado: LeadEstado
  valor: number
  origen: string
  fechaCreacion: string
  notas: Nota[]
}

// ===== COTIZACIONES =====
export type CotizacionEstado = "borrador" | "enviada" | "aprobada" | "rechazada"

export interface CotizacionItem {
  descripcion: string
  cantidad: number
  precioUnitario: number
  subtotal: number
}

export interface Cotizacion {
  id: string
  numero: string
  clienteId: string
  cliente: string
  leadId?: string
  estado: CotizacionEstado
  fechaCreacion: string
  fechaVencimiento: string
  items: CotizacionItem[]
  subtotal: number
  iva: number
  total: number
  notas: string
}

// ===== FINANZAS =====
export type CuotaEstado = "pendiente" | "pagada" | "vencida"

export interface Cuota {
  id: string
  obraId: string
  obra: string
  cliente: string
  monto: number
  fechaVencimiento: string
  fechaPago?: string
  estado: CuotaEstado
  descripcion: string
}

// ===== RRHH =====
export type EmpleadoTipo = "planta" | "subcontratado"
export type EmpleadoRol = "electricista" | "albanil" | "plomero" | "ingeniero" | "capataz" | "administrativo"

export interface Empleado {
  id: string
  nombre: string
  apellido: string
  dni: string
  tipo: EmpleadoTipo
  rol: EmpleadoRol
  obraAsignada?: string
  obraAsignadaId?: string
  telefono: string
  email: string
  fechaIngreso: string
  jornal: number
}

// ===== DASHBOARD =====
export interface DashboardKpi {
  label: string
  value: string
  delta: string
  positive: boolean
  icon: string
  sublabel?: string
}

export interface Actividad {
  id: string
  tipo: string
  descripcion: string
  fecha: string
  icon: string
}

export interface Alerta {
  id: string
  tipo: "danger" | "warning"
  mensaje: string
}

// ===== DOCUMENTOS =====
export type DocumentoTipo = "contrato" | "presupuesto" | "plano" | "certificado" | "acta"
export type DocumentoEstado = "vigente" | "borrador" | "firmado" | "vencido"

export interface Documento {
  id: string
  tipo: DocumentoTipo
  titulo: string
  obraId?: string
  obraNombre?: string
  cliente?: string
  estado: DocumentoEstado
  fecha: string
  tamanio: string
  responsable: string
  version: string
}

// ===== CLIENTES =====
export interface Cliente {
  id: string
  nombre: string
  contacto: string
  telefono: string
  email: string
  cuit: string
  direccion: string
}

// ===== PROVEEDORES =====
export interface Proveedor {
  id: string
  nombre: string
  contacto: string
  telefono: string
  email: string
  cuit: string
  rubros: string[]
}
