interface FilterChipProps {
  label: string
  active: boolean
  onClick: () => void
}

export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={[
        'rounded-full px-3 py-1 text-[11px] font-medium transition-all cursor-pointer',
        active
          ? 'bg-[var(--navy)] text-white border border-[var(--navy)]'
          : 'bg-white border border-black/10 text-gray-500 hover:border-black/20',
      ].join(' ')}
    >
      {label}
    </button>
  )
}
