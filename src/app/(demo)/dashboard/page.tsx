"use client"

import dynamic from "next/dynamic"
import {
  TrendingUp,
  TrendingDown,
  HardHat,
  Package,
  DollarSign,
  Users,
  AlertTriangle,
  BarChart3,
} from "lucide-react"
import ActivityFeed from "@/components/modules/dashboard/ActivityFeed"
import AlertsPanel from "@/components/modules/dashboard/AlertsPanel"
import {
  kpis,
  actividades,
  alertas,
  datosIngresos,
  datosObrasDonut,
  flujoBusiness,
  rentabilidadPorObra,
} from "@/data/dashboard"

const IncomeChart = dynamic(() => import("@/components/modules/dashboard/IncomeChart"), {
  ssr: false,
  loading: () => <div className="rounded-2xl bg-gray-100 animate-pulse h-64" />,
})

const ObrasDonut = dynamic(() => import("@/components/modules/dashboard/ObrasDonut"), {
  ssr: false,
  loading: () => <div className="rounded-2xl bg-gray-100 animate-pulse h-64" />,
})

const RentabilidadChart = dynamic(
  () => import("@/components/modules/dashboard/RentabilidadChart"),
  {
    ssr: false,
    loading: () => <div className="rounded-2xl bg-gray-100 animate-pulse h-56" />,
  }
)

const FlujoBusiness = dynamic(() => import("@/components/modules/dashboard/FlujoBusiness"), {
  ssr: false,
  loading: () => <div className="rounded-2xl bg-gray-100 animate-pulse h-36" />,
})

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  AlertTriangle: <AlertTriangle className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  DollarSign: <DollarSign className="w-5 h-5" />,
  HardHat: <HardHat className="w-5 h-5" />,
  Package: <Package className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
}

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-primary/50 leading-tight">
                {kpi.label}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  kpi.positive
                    ? "bg-brand-accent/10 text-brand-accent"
                    : "bg-red-50 text-red-500"
                }`}
              >
                {iconMap[kpi.icon] ?? <BarChart3 className="w-5 h-5" />}
              </div>
            </div>
            <div className="text-3xl font-extrabold text-brand-primary mb-1">{kpi.value}</div>
            {kpi.sublabel && (
              <div className="text-xs text-brand-primary/40 mb-1">{kpi.sublabel}</div>
            )}
            <div
              className={`flex items-center gap-1 text-xs font-semibold ${
                kpi.positive ? "text-green-600" : "text-red-500"
              }`}
            >
              {kpi.positive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Flujo del negocio */}
      <FlujoBusiness data={flujoBusiness} />

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <IncomeChart data={datosIngresos} />
        </div>
        <ObrasDonut data={datosObrasDonut} />
      </div>

      {/* Rentabilidad */}
      <RentabilidadChart data={rentabilidadPorObra} />

      {/* Activity + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ActivityFeed actividades={actividades} />
        <AlertsPanel alertas={alertas} />
      </div>
    </div>
  )
}
