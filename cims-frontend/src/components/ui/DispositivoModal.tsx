import { useNavigate } from '@tanstack/react-router'
import type { Dispositivo } from '@/lib/api'
import { StatusBadge } from './StatusBadge'
import { ScoreBadge } from './ScoreBadge'

interface DispositivoModalProps {
  open: boolean
  onClose: () => void
  dispositivo: Dispositivo | null
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-blue-50/50 rounded p-2">
      <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{label}</div>
      <div className="text-[12px] text-gray-800 font-medium">{children}</div>
    </div>
  )
}

export function DispositivoModal({ open, onClose, dispositivo }: DispositivoModalProps) {
  const navigate = useNavigate()
  if (!dispositivo) return null

  const score = dispositivo.scoreIA
  const isAltoRiesgo = score !== null && score >= 80

  return (
    <div
      style={{
        display: open ? 'flex' : 'none',
        background: 'rgba(0,0,0,0.35)',
        minHeight: 400,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-[10px] p-5 w-[480px] max-w-[90%] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[13px] font-semibold text-gray-900">
            Dispositivo · IMEI {dispositivo.imei}
          </h2>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Banner alto riesgo */}
        {isAltoRiesgo && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-[11px] text-red-800 mb-3">
            Score IA {score}/100 · {dispositivo.alias} identificado como alto riesgo
          </div>
        )}

        {/* Grid de datos */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <InfoCell label="IMEI">
            <code className="text-[11px]">{dispositivo.imei}</code>
          </InfoCell>
          <InfoCell label="Alias">{dispositivo.alias}</InfoCell>
          <InfoCell label="Estado">
            <StatusBadge estado={dispositivo.lista} />
          </InfoCell>
          <InfoCell label="Score IA">
            {score !== null ? <ScoreBadge score={score} /> : <span className="text-green-600">—</span>}
          </InfoCell>
          <InfoCell label="Primera detección">{dispositivo.primeraDeteccion ?? '—'}</InfoCell>
          <InfoCell label="Última actividad">{dispositivo.ultimaActividad}</InfoCell>
        </div>

        {/* IMSI asociados */}
        {dispositivo.imsis && dispositivo.imsis.length > 0 && (
          <div className="mb-4">
            <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              IMSI asociados ({dispositivo.imsiCount})
            </div>
            <ul className="space-y-1">
              {dispositivo.imsis.map((imsi, i) => {
                const [num, meta] = imsi.split('·')
                return (
                  <li key={i} className="flex items-center justify-between gap-2">
                    <code className="text-[11px] text-gray-700">{num}</code>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">{meta}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Botones */}
        <div className="flex gap-2 justify-end">
          {dispositivo.lista === 'negra' && (
            <button
              onClick={() => { navigate({ to: '/alertas' as '/' }); onClose() }}
              className="text-[11px] font-semibold px-3 py-1.5 rounded transition-colors text-white"
              style={{ background: 'var(--navy)' }}
            >
              Ver alertas relacionadas
            </button>
          )}
          {dispositivo.lista === 'gris' && (
            <button
              onClick={onClose}
              className="bg-red-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded hover:bg-red-700 transition-colors"
            >
              Promover a lista negra
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-white border border-black/10 text-gray-500 text-[11px] font-medium px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
