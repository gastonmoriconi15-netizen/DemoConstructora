"use client"

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface DonutData {
  name: string
  value: number
  color: string
}

export default function ObrasDonut({ data }: { data: DonutData[] }) {
  return (
    <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
      <h3 className="font-extrabold text-brand-primary mb-4">Estado de Obras</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(v: number) => [`${v} obras`, ""]} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
