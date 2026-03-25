interface KpiCardProps {
  label: string
  value: number | string
  delta?: string
  deltaType?: 'up' | 'down' | 'neutral'
  accent: 'danger' | 'warning' | 'success' | 'info'
}

const accentBorder: Record<KpiCardProps['accent'], string> = {
  danger:  'border-l-[var(--danger)]',
  warning: 'border-l-[var(--warning)]',
  success: 'border-l-[var(--success)]',
  info:    'border-l-[var(--info)]',
}

const deltaColor: Record<NonNullable<KpiCardProps['deltaType']>, string> = {
  up:      'text-red-500',
  down:    'text-green-600',
  neutral: 'text-gray-400',
}

export function KpiCard({ label, value, delta, deltaType = 'neutral', accent }: KpiCardProps) {
  return (
    <div
      className={`bg-white border border-black/[0.08] rounded-[9px] p-3 border-l-[3px] ${accentBorder[accent]}`}
    >
      <div className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">{label}</div>
      <div className="text-[22px] font-semibold text-gray-900 leading-none mt-1">
        {typeof value === 'number' ? value.toLocaleString('es-CL') : value}
      </div>
      {delta && (
        <div className={`text-[10px] mt-1 ${deltaColor[deltaType]}`}>{delta}</div>
      )}
    </div>
  )
}
