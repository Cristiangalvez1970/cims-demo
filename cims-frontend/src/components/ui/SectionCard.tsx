import type { ReactNode } from 'react'

interface SectionCardProps {
  title: string
  subtitle?: string
  action?: { label: string; onClick: () => void }
  children: ReactNode
}

export function SectionCard({ title, subtitle, action, children }: SectionCardProps) {
  return (
    <div className="bg-white border border-black/[0.08] rounded-[9px] p-3">
      <div className="flex items-start justify-between mb-2 gap-2">
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-gray-800 truncate">{title}</div>
          {subtitle && (
            <div className="text-[10px] text-gray-400 mt-0.5 truncate">{subtitle}</div>
          )}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="text-[11px] text-[var(--info)] hover:underline flex-shrink-0"
          >
            {action.label}
          </button>
        )}
      </div>
      {children}
    </div>
  )
}
