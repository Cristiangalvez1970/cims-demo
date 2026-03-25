import { useNavigate } from '@tanstack/react-router'
import type { Penal } from '@/lib/api'

interface PenalDetailPanelProps {
  penal: Penal | null
  onClose: () => void
}

const operadorStyles: Record<string, string> = {
  Movistar: 'bg-blue-50 text-blue-800',
  Entel:    'bg-indigo-50 text-indigo-800',
  Claro:    'bg-red-50 text-red-800',
  WOM:      'bg-purple-50 text-purple-800',
}

function Stat({ label, value, color }: { label: string; value: string | number; color?: string }) {
  return (
    <div className="bg-gray-50 rounded p-2 text-center">
      <div className="text-[13px] font-semibold" style={{ color }}>
        {typeof value === 'number' ? value.toLocaleString('es-CL') : value}
      </div>
      <div className="text-[9px] text-gray-400 uppercase tracking-wide">{label}</div>
    </div>
  )
}

export function PenalDetailPanel({ penal, onClose }: PenalDetailPanelProps) {
  const navigate = useNavigate()

  if (!penal) {
    return (
      <div className="bg-white border border-black/[0.08] rounded-[9px] p-4 text-center text-[11px] text-gray-400">
        Selecciona un recinto del mapa
      </div>
    )
  }

  const alertas = penal.alertasActivas ?? 0

  return (
    <div className="bg-white border border-black/[0.08] rounded-[9px] p-3">
      {/* Header */}
      <div className="flex items-start justify-between mb-2 gap-2">
        <div className="min-w-0">
          <div className="text-[12px] font-semibold text-gray-900 truncate">{penal.nombre}</div>
          <div className="text-[10px] text-gray-400 truncate">{penal.region}</div>
        </div>
        <button
          onClick={onClose}
          className="w-5 h-5 flex items-center justify-center rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex-shrink-0 text-[11px]"
        >
          ✕
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1.5 mb-3">
        <Stat label="internos"  value={penal.internos} />
        <Stat label="negra"     value={penal.negra}    color="var(--danger)"  />
        <Stat label="gris"      value={penal.gris}     color="var(--warning)" />
        <Stat label="blanca"    value={penal.blanca}   color="var(--success)" />
        <Stat label="cobertura" value={`${penal.cobertura}%`}
              color={penal.cobertura >= 90 ? 'var(--info)' : 'var(--warning)'} />
        <div className="bg-gray-50 rounded p-2 text-center">
          {alertas > 0 ? (
            <>
              <div className="text-[13px] font-semibold text-red-600">{alertas}</div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wide">alertas</div>
            </>
          ) : (
            <>
              <div className="text-[13px] font-semibold text-green-600">0</div>
              <div className="text-[9px] text-gray-400 uppercase tracking-wide">alertas</div>
            </>
          )}
        </div>
      </div>

      {/* Operadores */}
      {penal.operadores && penal.operadores.length > 0 && (
        <div className="mb-2">
          <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-1">Operadores</div>
          <div className="flex flex-wrap gap-1">
            {penal.operadores.map((op) => (
              <span
                key={op}
                className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${operadorStyles[op] ?? 'bg-gray-100 text-gray-600'}`}
              >
                {op}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bandas */}
      {penal.bandas && penal.bandas.length > 0 && (
        <div className="mb-3">
          <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-1">Bandas</div>
          <div className="flex gap-1">
            {penal.bandas.map((b) => (
              <span key={b} className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Alertas activas */}
      <div className="mb-2">
        {alertas > 0 ? (
          <span className="text-[10px] font-semibold text-red-600">⚠ {alertas} alerta(s) activa(s)</span>
        ) : (
          <span className="text-[10px] text-green-600 font-medium">✓ Sin alertas</span>
        )}
      </div>

      {/* Acción */}
      {alertas > 0 && (
        <button
          onClick={() => navigate({ to: '/alertas' as '/' })}
          className="w-full text-[10px] font-semibold py-1.5 rounded transition-colors text-white"
          style={{ background: 'var(--navy)' }}
        >
          Ver alertas →
        </button>
      )}
    </div>
  )
}
