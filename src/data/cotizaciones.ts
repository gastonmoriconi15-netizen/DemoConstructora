import type { Cotizacion } from "@/types"

export const initialCotizaciones: Cotizacion[] = [
  {
    id: "cot-1", numero: "COT-2025-001", clienteId: "cli-5", cliente: "Desarrollos Patagónicos SRL", leadId: undefined,
    estado: "aprobada", fechaCreacion: "2024-08-15", fechaVencimiento: "2024-09-15",
    items: [
      { descripcion: "Sistema bomba contrafuego principal 50HP", cantidad: 1, precioUnitario: 2100000, subtotal: 2100000 },
      { descripcion: "Red de rociadores automáticos (150 u)", cantidad: 150, precioUnitario: 8500, subtotal: 1275000 },
      { descripcion: "Tablero de control y mano de obra", cantidad: 1, precioUnitario: 725000, subtotal: 725000 },
    ],
    subtotal: 4100000, iva: 861000, total: 4961000,
    notas: "Precio válido 30 días. No incluye gestión de aprobación bomberos.",
  },
  {
    id: "cot-2", numero: "COT-2025-002", clienteId: "cli-2", cliente: "QuímiCo SA", leadId: "lead-3",
    estado: "enviada", fechaCreacion: "2025-04-05", fechaVencimiento: "2025-05-05",
    items: [
      { descripcion: "Tableros de distribución trifásicos (3 u)", cantidad: 3, precioUnitario: 480000, subtotal: 1440000 },
      { descripcion: "Cableado y bandeja portacable (350m)", cantidad: 350, precioUnitario: 9500, subtotal: 3325000 },
      { descripcion: "Instalación y puesta en servicio", cantidad: 1, precioUnitario: 2035000, subtotal: 2035000 },
    ],
    subtotal: 6800000, iva: 1428000, total: 8228000,
    notas: "Incluye planos as-built y certificado de instalación.",
  },
  {
    id: "cot-3", numero: "COT-2025-003", clienteId: "cli-3", cliente: "Municipalidad de Cipolletti", leadId: "lead-2",
    estado: "borrador", fechaCreacion: "2025-04-14", fechaVencimiento: "2025-05-14",
    items: [
      { descripcion: "Red cloacal DN200 (800m)", cantidad: 800, precioUnitario: 3600, subtotal: 2880000 },
      { descripcion: "Cámaras de inspección (12 u)", cantidad: 12, precioUnitario: 95000, subtotal: 1140000 },
      { descripcion: "Obra civil y conexiones", cantidad: 1, precioUnitario: 480000, subtotal: 480000 },
    ],
    subtotal: 4500000, iva: 945000, total: 5445000,
    notas: "Cotización preliminar para licitación. Sujeta a pliego definitivo.",
  },
  {
    id: "cot-4", numero: "COT-2025-004", clienteId: "cli-8", cliente: "Hospital Regional Neuquén", leadId: "lead-6",
    estado: "borrador", fechaCreacion: "2025-04-18", fechaVencimiento: "2025-05-18",
    items: [
      { descripcion: "Tablero eléctrico hospitalario con UPS (2 u)", cantidad: 2, precioUnitario: 1850000, subtotal: 3700000 },
      { descripcion: "Cableado circuitos críticos", cantidad: 1, precioUnitario: 2800000, subtotal: 2800000 },
      { descripcion: "Puesta a tierra especial hospitales", cantidad: 1, precioUnitario: 1200000, subtotal: 1200000 },
      { descripcion: "Certificación y habilitación", cantidad: 1, precioUnitario: 1400000, subtotal: 1400000 },
    ],
    subtotal: 9100000, iva: 1911000, total: 11011000,
    notas: "Precio según normativa IRAM para instalaciones eléctricas hospitalarias.",
  },
  {
    id: "cot-5", numero: "COT-2025-005", clienteId: "cli-4", cliente: "Agropecuaria San Jorge",
    estado: "aprobada", fechaCreacion: "2025-03-01", fechaVencimiento: "2025-04-01",
    items: [
      { descripcion: "Tablero seccional 400A con protecciones", cantidad: 1, precioUnitario: 980000, subtotal: 980000 },
      { descripcion: "Cableado trifásico galpón (600m)", cantidad: 600, precioUnitario: 3600, subtotal: 2160000 },
      { descripcion: "Iluminación LED industrial (24 luminarias)", cantidad: 24, precioUnitario: 11000, subtotal: 264000 },
    ],
    subtotal: 3404000, iva: 714840, total: 4118840,
    notas: "Incluye sistema de puesta a tierra certificado.",
  },
  {
    id: "cot-6", numero: "COT-2025-006", clienteId: "cli-7", cliente: "Petroq SA", leadId: "lead-1",
    estado: "borrador", fechaCreacion: "2025-04-16", fechaVencimiento: "2025-05-16",
    items: [
      { descripcion: "Proyecto ejecutivo instalación eléctrica ATEX Zona 1", cantidad: 1, precioUnitario: 2500000, subtotal: 2500000 },
      { descripcion: "Tableros antiexplosivos (4 u)", cantidad: 4, precioUnitario: 1800000, subtotal: 7200000 },
      { descripcion: "Cableado con bandejas ATEX (1.200m)", cantidad: 1200, precioUnitario: 4400, subtotal: 5280000 },
    ],
    subtotal: 14980000, iva: 3145800, total: 18125800,
    notas: "Incluye certificación IRAM 4062 para zonas peligrosas.",
  },
]
