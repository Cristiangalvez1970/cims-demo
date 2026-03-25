interface ProgressBarProps {
  label: string
  value: number
  color?: string
}

export function ProgressBar({ label, value, color = 'var(--info)' }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-2 py-[5px]">
      <span className="text-[11px] text-gray-600 w-[130px] flex-shrink-0 truncate">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-[6px] overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className="text-[10px] text-gray-500 w-7 text-right flex-shrink-0">{value}%</span>
    </div>
  )
}
