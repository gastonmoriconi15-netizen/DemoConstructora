"use client"

import dynamic from "next/dynamic"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend
} from "recharts"
import { datosFinancierosMensuales, obrasPorEstado, stockPorCategoria } from "@/data/reportes"
import { formatCurrency } from "@/lib/utils"

const ChartContainer = dynamic(
  () => Promise.resolve(({ children }: { children: React.ReactNode }) => <>{children}</>),
  { ssr: false, loading: () => <div className="h-64 rounded-2xl bg-gray-100 animate-pulse" /> }
)

export default function ReportesPage() {
  return (
    <div className="space-y-6">
      {/* Financiero mensual */}
      <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
        <h3 className="font-extrabold text-brand-primary mb-4">Resultado Financiero Mensual</h3>
        <ChartContainer>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={datosFinancierosMensuales} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b10" />
              <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#f59e0b" strokeWidth={2.5} name="Ingresos" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="egresos" stroke="#ef4444" strokeWidth={2.5} name="Egresos" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="resultado" stroke="#22c55e" strokeWidth={2.5} name="Resultado" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Obras por estado */}
        <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
          <h3 className="font-extrabold text-brand-primary mb-4">Obras por Estado</h3>
          <ChartContainer>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={obrasPorEstado} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b10" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="estado" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip formatter={(v: number) => [`${v} obras`, "Cantidad"]} />
                <Bar dataKey="cantidad" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Stock por categoría */}
        <div className="rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-lg shadow-brand-primary/5">
          <h3 className="font-extrabold text-brand-primary mb-4">Stock por Categoría</h3>
          <div className="space-y-2">
            {stockPorCategoria.map((s) => (
              <div key={s.categoria} className="flex items-center justify-between p-3 rounded-xl bg-brand-bg">
                <div>
                  <div className="font-semibold text-brand-primary text-sm capitalize">{s.categoria}</div>
                  <div className="text-brand-primary/40 text-xs">{s.items} {s.items === 1 ? "artículo" : "artículos"}</div>
                </div>
                <div className="text-brand-accent font-extrabold text-sm">{formatCurrency(s.valorTotal)}</div>
              </div>
            ))}
            <div className="flex items-center justify-between p-3 rounded-xl border border-brand-primary/10 bg-white">
              <div className="font-bold text-brand-primary text-sm">Total inventario</div>
              <div className="font-extrabold text-brand-primary text-base">
                {formatCurrency(stockPorCategoria.reduce((a, s) => a + s.valorTotal, 0))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
