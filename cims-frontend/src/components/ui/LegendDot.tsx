interface LegendDotProps {
  color: string
  label: string
}

export function LegendDot({ color, label }: LegendDotProps) {
  return (
    <span className="flex items-center gap-1">
      <span
        className="w-2 h-2 rounded-sm flex-shrink-0"
        style={{ background: color }}
      />
      <span>{label}</span>
    </span>
  )
}
