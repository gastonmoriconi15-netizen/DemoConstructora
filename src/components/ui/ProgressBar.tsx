interface ProgressBarProps {
  value: number
  showLabel?: boolean
  color?: string
}

export default function ProgressBar({ value, showLabel = true, color = "bg-brand-accent" }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 bg-brand-primary/10 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-bold text-brand-primary/60 w-9 text-right">{value}%</span>
      )}
    </div>
  )
}
