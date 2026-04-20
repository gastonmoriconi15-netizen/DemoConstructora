"use client"

import { Menu, Bell } from "lucide-react"

interface TopbarProps {
  onMenuClick: () => void
  title: string
}

export default function Topbar({ onMenuClick, title }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-brand-primary/10 flex items-center justify-between px-5 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden text-brand-primary/60 hover:text-brand-primary transition"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-brand-primary font-extrabold text-lg">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative text-brand-primary/60 hover:text-brand-primary transition">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">
            3
          </span>
        </button>
      </div>
    </header>
  )
}
