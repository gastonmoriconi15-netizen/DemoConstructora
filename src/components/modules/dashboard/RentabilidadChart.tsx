"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from "recharts"

interface RentData {
  nombre: string
  pct: number
  enRiesgo: boolean
}

interface RentabilidadChartProps {
  data: RentData[]
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-brand-primary/10 rounded-xl p-3 shadow-lg text-xs">
      <p className="font-bold text-brand-primary mb-1">{label}</p>
      <p className="text-brand-primary/70">
        Rentabilidad: <strong>{payload[0].value}%</strong>
      </p>
    </div>
  )
}

export default function RentabilidadChart({ data }: RentabilidadChartProps) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-brand-primary">Rentabilidad por Obra</h3>
        <div className="flex items-center gap-3 text-xs text-brand-primary/50">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-brand-accent inline-block" /> Normal
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-red-400 inline-block" /> En riesgo
          </span>
          <span className="flex items-center gap-1 border-t border-dashed border-green-400 w-6" /> Objetivo 20%
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b08" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 30]}
            tick={{ fontSize: 11 }}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            dataKey="nombre"
            type="category"
            tick={{ fontSize: 10, fill: "#1e293b99" }}
            width={110}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            x={20}
            stroke="#22c55e"
            strokeDasharray="4 2"
            label={{ value: "20%", position: "top", fontSize: 10, fill: "#22c55e" }}
          />
          <Bar dataKey="pct" radius={[0, 6, 6, 0]} maxBarSize={24}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.enRiesgo ? "#f87171" : "#f59e0b"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
