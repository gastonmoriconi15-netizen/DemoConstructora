import { TrendingUp, TrendingDown, HardHat, Package, DollarSign, Users, BarChart3 } from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  HardHat: <HardHat className="w-5 h-5" />,
  Package: <Package className="w-5 h-5" />,
  DollarSign: <DollarSign className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
}

interface KpiCardProps {
  label: string
  value: string
  delta: string
  positive: boolean
  icon: string
}

export default function KpiCard({ label, value, delta, positive, icon }: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-primary/50">
          {label}
        </span>
        <div className="w-9 h-9 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent">
          {iconMap[icon] ?? <BarChart3 className="w-5 h-5" />}
        </div>
      </div>
      <div className="text-3xl font-extrabold text-brand-primary mb-2">{value}</div>
      <div className={`flex items-center gap-1 text-xs font-semibold ${positive ? "text-green-600" : "text-red-500"}`}>
        {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {delta}
      </div>
    </div>
  )
}
