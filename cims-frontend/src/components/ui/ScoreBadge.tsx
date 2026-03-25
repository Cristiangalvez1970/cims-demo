interface ScoreBadgeProps {
  score: number
}

export function ScoreBadge({ score }: ScoreBadgeProps) {
  const color =
    score >= 80 ? 'var(--danger)' : score >= 60 ? 'var(--warning)' : '#9ca3af'

  return (
    <span className="flex items-center gap-1.5">
      <span className="text-[12px] font-semibold" style={{ color }}>
        {score}
      </span>
      <span
        className="rounded-full"
        style={{
          width: 56,
          height: 5,
          background: `linear-gradient(to right, ${color} ${score}%, #e5e7eb ${score}%)`,
        }}
      />
    </span>
  )
}
