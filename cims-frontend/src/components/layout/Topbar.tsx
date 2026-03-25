import { useAppStore } from '@/store/useAppStore'
import { useNavigate } from '@tanstack/react-router'

export function Topbar() {
  const currentSection = useAppStore((s) => s.currentSection)
  const currentTitle = useAppStore((s) => s.currentTitle)
  const alertCount = useAppStore((s) => s.alertCount)
  const navigate = useNavigate()

  const isSameLabel = currentSection === currentTitle

  return (
    <header
      className="h-[50px] bg-white border-b flex items-center px-5 gap-3 flex-shrink-0"
      style={{ borderColor: '#e5e7eb' }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0 text-[13px]">
        {isSameLabel ? (
          <span className="font-medium text-gray-800 truncate">{currentTitle}</span>
        ) : (
          <>
            <span className="text-gray-400 truncate">{currentSection}</span>
            <span className="text-gray-300">›</span>
            <span className="font-medium text-gray-800 truncate">{currentTitle}</span>
          </>
        )}
      </div>

      {/* Derecha */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Fecha/hora estática */}
        <span className="text-[12px] text-gray-400 hidden sm:block">25 mar 2026 · 09:14</span>

        {/* Campana con badge */}
        <button
          className="relative w-8 h-8 flex items-center justify-center rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
          onClick={() => navigate({ to: '/alertas' as '/' })}
          title="Ver alertas"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 2a4.5 4.5 0 0 0-4.5 4.5v2.75L2 11.5h12l-1.5-2.25V6.5A4.5 4.5 0 0 0 8 2z" />
            <path d="M6.5 11.5a1.5 1.5 0 0 0 3 0" />
          </svg>
          {alertCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 text-[9px] font-bold min-w-[14px] h-[14px] flex items-center justify-center rounded-full px-0.5"
              style={{ background: 'var(--danger)', color: '#fff' }}
            >
              {alertCount}
            </span>
          )}
        </button>

        {/* Pill PILOTO */}
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
          style={{ background: '#fef3c7', color: '#92400e' }}
        >
          PILOTO
        </span>

        {/* Pill VIVO */}
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
          style={{ background: '#dcfce7', color: '#166534' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: 'var(--success)' }}
          />
          VIVO
        </span>
      </div>
    </header>
  )
}
