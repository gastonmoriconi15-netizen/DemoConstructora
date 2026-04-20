"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, HardHat, Package, Users,
  DollarSign, UserCheck, BarChart3, FolderOpen, X
} from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/obras", label: "Obras", icon: HardHat },
  { href: "/stock", label: "Stock / Materiales", icon: Package },
  { href: "/comercial", label: "Comercial / CRM", icon: Users },
  { href: "/finanzas", label: "Finanzas", icon: DollarSign },
  { href: "/rrhh", label: "Recursos Humanos", icon: UserCheck },
  { href: "/documentos", label: "Documentos", icon: FolderOpen },
  { href: "/reportes", label: "Reportes", icon: BarChart3 },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 h-screen z-30 w-64 bg-brand-primary flex flex-col
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-accent rounded-xl flex items-center justify-center flex-shrink-0">
              <HardHat className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <div className="text-white font-extrabold text-base leading-tight">ConstructFlow</div>
              <div className="text-white/40 text-[10px] font-mono">Gestión de Obras</div>
            </div>
          </div>
          <button onClick={onClose} className="md:hidden text-white/40 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/")
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition
                  ${active
                    ? "bg-brand-accent text-brand-primary"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-brand-primary font-bold text-sm">
              U
            </div>
            <div>
              <div className="text-white text-xs font-semibold">Usuario Demo</div>
              <div className="text-white/40 text-[10px]">demo@constructflow.com</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
