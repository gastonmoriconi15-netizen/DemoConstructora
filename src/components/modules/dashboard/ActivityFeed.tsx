import { HardHat, FileText, DollarSign, Package, Users } from "lucide-react"
import type { Actividad } from "@/types"

const iconMap: Record<string, React.ReactNode> = {
  HardHat: <HardHat className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  DollarSign: <DollarSign className="w-4 h-4" />,
  Package: <Package className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
}

export default function ActivityFeed({ actividades }: { actividades: Actividad[] }) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <h3 className="font-extrabold text-brand-primary mb-4">Actividad reciente</h3>
      <div className="space-y-3">
        {actividades.map((act) => (
          <div key={act.id} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center flex-shrink-0 mt-0.5">
              {iconMap[act.icon] ?? <HardHat className="w-4 h-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-brand-primary/80">{act.descripcion}</p>
              <p className="text-xs text-brand-primary/40 mt-0.5">{act.fecha}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
