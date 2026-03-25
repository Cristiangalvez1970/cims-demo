import type { Penal } from '@/lib/api'

interface PenalCardProps {
  penal: Penal
  onClick: () => void
}

export function PenalCard({ penal, onClick }: PenalCardProps) {
  const coberturaColor = penal.cobertura >= 90 ? '#185FA5' : '#d97706'

  return (
    <div
      onClick={onClick}
      className="bg-white border border-black/[0.08] rounded-[9px] p-3 cursor-pointer transition-colors hover:border-blue-300"
    >
      {/* Header */}
      <div className="mb-2">
        <div className="text-[12px] font-semibold text-gray-900 truncate">{penal.nombre}</div>
        <div className="text-[10px] text-gray-400 truncate">{penal.region}</div>
      </div>

      {/* Alert badge */}
      {(penal.alertasActivas ?? 0) > 0 && (
        <div className="text-[9px] font-bold text-red-600 mb-2">
          ⚠ {penal.alertasActivas} alerta(s) activa(s)
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-1.5">
        <div className="text-center">
          <div className="text-[14px] font-semibold" style={{ color: 'var(--danger)' }}>
            {penal.negra.toLocaleString('es-CL')}
          </div>
          <div className="text-[9px] text-gray-400 uppercase tracking-wide">negra</div>
        </div>
        <div className="text-center">
          <div className="text-[14px] font-semibold" style={{ color: 'var(--warning)' }}>
            {penal.gris.toLocaleString('es-CL')}
          </div>
          <div className="text-[9px] text-gray-400 uppercase tracking-wide">gris</div>
        </div>
        <div className="text-center">
          <div className="text-[14px] font-semibold" style={{ color: 'var(--success)' }}>
            {penal.blanca.toLocaleString('es-CL')}
          </div>
          <div className="text-[9px] text-gray-400 uppercase tracking-wide">blanca</div>
        </div>
        <div className="text-center">
          <div className="text-[14px] font-semibold" style={{ color: coberturaColor }}>
            {penal.cobertura}%
          </div>
          <div className="text-[9px] text-gray-400 uppercase tracking-wide">cobertura</div>
        </div>
      </div>
    </div>
  )
}
