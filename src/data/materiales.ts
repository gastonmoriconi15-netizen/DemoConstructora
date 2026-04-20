import type { Material, MovimientoStock } from "@/types"

export const initialMateriales: Material[] = [
  { id: "mat-1", codigo: "EL-001", nombre: "Cable XLPE 95mm² Tripolar", categoria: "electrico", stockActual: 450, stockMinimo: 100, unidad: "m", precioUnitario: 8500, proveedor: "Electromac SA" },
  { id: "mat-2", codigo: "EL-002", nombre: "Disyuntor Termomagnético 3x100A", categoria: "electrico", stockActual: 12, stockMinimo: 5, unidad: "u", precioUnitario: 45000, proveedor: "Electromac SA" },
  { id: "mat-3", codigo: "EL-003", nombre: "Transformador 250kVA 13.2/0.38kV", categoria: "electrico", stockActual: 2, stockMinimo: 1, unidad: "u", precioUnitario: 1850000, proveedor: "ABB Argentina" },
  { id: "mat-4", codigo: "EL-004", nombre: "Bandeja Portacable Perforada 200x100mm", categoria: "electrico", stockActual: 80, stockMinimo: 20, unidad: "m", precioUnitario: 3200, proveedor: "Electromac SA" },
  { id: "mat-5", codigo: "EL-005", nombre: "Tomacorriente Industrial Trifásico 32A", categoria: "electrico", stockActual: 4, stockMinimo: 8, unidad: "u", precioUnitario: 12500, proveedor: "Electromac SA" },
  { id: "mat-6", codigo: "HI-001", nombre: "Caño Acero Negro SCH40 DN100", categoria: "hidraulico", stockActual: 120, stockMinimo: 30, unidad: "m", precioUnitario: 15800, proveedor: "Tubosur SRL" },
  { id: "mat-7", codigo: "HI-002", nombre: "Bomba Centrífuga 15HP 3\"", categoria: "hidraulico", stockActual: 3, stockMinimo: 2, unidad: "u", precioUnitario: 380000, proveedor: "Hidráulica Patagónica" },
  { id: "mat-8", codigo: "HI-003", nombre: "Válvula Esclusa DN80 PN16", categoria: "hidraulico", stockActual: 8, stockMinimo: 4, unidad: "u", precioUnitario: 28000, proveedor: "Tubosur SRL" },
  { id: "mat-9", codigo: "HI-004", nombre: "Tanque Hidroneumático 200L", categoria: "hidraulico", stockActual: 2, stockMinimo: 2, unidad: "u", precioUnitario: 145000, proveedor: "Hidráulica Patagónica" },
  { id: "mat-10", codigo: "CO-001", nombre: "Cemento Portland 50kg", categoria: "construccion", stockActual: 45, stockMinimo: 20, unidad: "bolsa", precioUnitario: 4800, proveedor: "Materiales Norte SRL" },
  { id: "mat-11", codigo: "CO-002", nombre: "Hierro Redondo 12mm x 12m", categoria: "construccion", stockActual: 85, stockMinimo: 30, unidad: "barra", precioUnitario: 9200, proveedor: "Siderúrgica Patagónica" },
  { id: "mat-12", codigo: "CO-003", nombre: "Arena Fina (m³)", categoria: "construccion", stockActual: 12, stockMinimo: 5, unidad: "m³", precioUnitario: 18000, proveedor: "Materiales Norte SRL" },
  { id: "mat-13", codigo: "HE-001", nombre: "Amoladora Angular 9\"", categoria: "herramientas", stockActual: 4, stockMinimo: 2, unidad: "u", precioUnitario: 85000, proveedor: "Ferretería Industrial" },
  { id: "mat-14", codigo: "SE-001", nombre: "Casco de Seguridad ANSI Z89.1", categoria: "seguridad", stockActual: 25, stockMinimo: 15, unidad: "u", precioUnitario: 3500, proveedor: "Seguridad Total SA" },
  { id: "mat-15", codigo: "SE-002", nombre: "Arnés de Seguridad Completo", categoria: "seguridad", stockActual: 3, stockMinimo: 5, unidad: "u", precioUnitario: 28000, proveedor: "Seguridad Total SA" },
]

export const initialMovimientos: MovimientoStock[] = [
  { id: "mov-1", materialId: "mat-1", materialNombre: "Cable XLPE 95mm² Tripolar", tipo: "salida", cantidad: 200, obraId: "obra-1", obraNombre: "Subestación Eléctrica Zona Industrial Norte", fecha: "2025-04-01", nota: "Primer tramo de alimentación" },
  { id: "mov-2", materialId: "mat-6", materialNombre: "Caño Acero Negro SCH40 DN100", tipo: "salida", cantidad: 45, obraId: "obra-2", obraNombre: "Instalación Hidroneumática Planta Química", fecha: "2025-04-03", nota: "Tramo principal sala de bombas" },
  { id: "mov-3", materialId: "mat-10", materialNombre: "Cemento Portland 50kg", tipo: "entrada", cantidad: 50, fecha: "2025-04-05", nota: "Compra OC-2025-018" },
  { id: "mov-4", materialId: "mat-2", materialNombre: "Disyuntor Termomagnético 3x100A", tipo: "salida", cantidad: 3, obraId: "obra-1", obraNombre: "Subestación Eléctrica Zona Industrial Norte", fecha: "2025-04-08", nota: "Tablero principal" },
  { id: "mov-5", materialId: "mat-15", materialNombre: "Arnés de Seguridad Completo", tipo: "salida", cantidad: 2, obraId: "obra-3", obraNombre: "Red Cloacal y Pluvial Barrio Los Álamos", fecha: "2025-04-10", nota: "EPP zanjas profundas" },
  { id: "mov-6", materialId: "mat-7", materialNombre: "Bomba Centrífuga 15HP 3\"", tipo: "entrada", cantidad: 2, fecha: "2025-04-12", nota: "Compra OC-2025-019 - Hidráulica Patagónica" },
  { id: "mov-7", materialId: "mat-11", materialNombre: "Hierro Redondo 12mm x 12m", tipo: "salida", cantidad: 30, obraId: "obra-3", obraNombre: "Red Cloacal y Pluvial Barrio Los Álamos", fecha: "2025-04-14", nota: "Cámaras de inspección" },
  { id: "mov-8", materialId: "mat-5", materialNombre: "Tomacorriente Industrial Trifásico 32A", tipo: "ajuste", cantidad: -2, fecha: "2025-04-15", nota: "Ajuste por inventario físico" },
]
