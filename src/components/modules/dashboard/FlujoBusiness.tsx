import { Users, FileText, HardHat, DollarSign, ArrowRight } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

interface FlujoEtapa {
  etapa: string
  icono: string
  cantidad: number | null
  valor: number
  color: string
}

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  HardHat: <HardHat className="w-5 h-5" />,
  DollarSign: <DollarSign className="w-5 h-5" />,
}

interface FlujoBusiness {
  data: FlujoEtapa[]
}

export default function FlujoBusiness({ data }: FlujoBusiness) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <h3 className="font-extrabold text-brand-primary mb-4">Flujo del Negocio</h3>
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {data.map((etapa, i) => (
          <div key={etapa.etapa} className="flex items-center gap-2 flex-shrink-0">
            {/* Etapa box */}
            <div className="flex flex-col items-center gap-2 min-w-[130px]">
              {/* Icon + count bubble */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center relative"
                style={{ backgroundColor: etapa.color + "20", color: etapa.color }}
              >
                {iconMap[etapa.icono] ?? <HardHat className="w-5 h-5" />}
                {etapa.cantidad !== null && (
                  <span
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-white text-[10px] font-extrabold flex items-center justify-center"
                    style={{ backgroundColor: etapa.color }}
                  >
                    {etapa.cantidad}
                  </span>
                )}
              </div>
              {/* Label */}
              <div className="text-center">
                <div className="text-xs font-bold text-brand-primary/60">{etapa.etapa}</div>
                <div className="text-sm font-extrabold text-brand-primary mt-0.5">{formatCurrency(etapa.valor)}</div>
              </div>
            </div>

            {/* Arrow (not after last) */}
            {i < data.length - 1 && (
              <ArrowRight className="w-5 h-5 text-brand-primary/20 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
