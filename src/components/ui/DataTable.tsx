import type { ReactNode } from "react"

export interface Column<T> {
  key: string
  header: string
  render?: (row: T) => ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  emptyMessage?: string
}

export default function DataTable<T extends { id: string }>({
  data,
  columns,
  emptyMessage = "Sin registros",
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-brand-primary/10 bg-white shadow-lg shadow-brand-primary/5">
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-brand-primary/10">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-3 text-left text-xs font-bold tracking-[0.15em] uppercase text-brand-primary/50"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-5 py-10 text-center text-brand-primary/40 text-sm">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row.id} className="border-b border-brand-primary/5 hover:bg-brand-bg transition">
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5 text-sm text-brand-primary/80">
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
