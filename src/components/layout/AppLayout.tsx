"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/obras": "Obras",
  "/stock": "Stock / Materiales",
  "/comercial": "Comercial / CRM",
  "/finanzas": "Finanzas",
  "/rrhh": "Recursos Humanos",
  "/reportes": "Reportes",
  "/documentos": "Documentos",
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  const baseRoute = "/" + pathname.split("/")[1]
  const title = pageTitles[baseRoute] ?? "ConstructFlow"

  return (
    <div className="flex h-screen bg-brand-bg overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto p-5 md:p-7">
          {children}
        </main>
      </div>
    </div>
  )
}
