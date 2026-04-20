"use client"

interface Tab {
  key: string
  label: string
  count?: number
}

interface TabsBarProps {
  tabs: Tab[]
  active: string
  onChange: (key: string) => void
}

export default function TabsBar({ tabs, active, onChange }: TabsBarProps) {
  return (
    <div className="flex gap-1 bg-brand-primary/5 rounded-xl p-1 w-fit">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`
            px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-2
            ${active === tab.key
              ? "bg-white text-brand-primary shadow-sm"
              : "text-brand-primary/50 hover:text-brand-primary"
            }
          `}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold
              ${active === tab.key ? "bg-brand-accent text-brand-primary" : "bg-brand-primary/10 text-brand-primary/60"}`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
