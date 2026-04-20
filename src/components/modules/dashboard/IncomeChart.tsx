"use client"

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts"
import { formatCurrency } from "@/lib/utils"

interface DataPoint {
  mes: string
  ingresos: number
  egresos: number
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-brand-primary/10 rounded-xl p-3 shadow-lg text-xs">
      <p className="font-bold text-brand-primary mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.name === "ingresos" ? "#f59e0b" : "#1e293b" }}>
          {p.name === "ingresos" ? "Ingresos" : "Egresos"}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

export default function IncomeChart({ data }: { data: DataPoint[] }) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <h3 className="font-extrabold text-brand-primary mb-4">Ingresos vs Egresos</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b10" />
          <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#1e293b80" }} />
          <YAxis tick={{ fontSize: 11, fill: "#1e293b80" }} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="ingresos" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: "#f59e0b" }} name="ingresos" />
          <Line type="monotone" dataKey="egresos" stroke="#1e293b" strokeWidth={2.5} dot={{ r: 4, fill: "#1e293b" }} name="egresos" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
