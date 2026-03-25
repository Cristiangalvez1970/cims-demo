import type { Alerta } from '@/lib/api'

interface ActionModalProps {
  open: boolean
  onClose: () => void
  alerta: Alerta | null
}

function InfoCell({ label, value }: { label: string; value?: string }) {
  return (
    <div className="bg-blue-50/50 rounded p-2">
      <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{label}</div>
      <div className="text-[12px] text-gray-800 font-medium">{value || '—'}</div>
    </div>
  )
}

export function ActionModal({ open, onClose, alerta }: ActionModalProps) {
  if (!alerta) return null

  const handleBloquear = () => {
    alert('Bloqueo enviado vía OABI. Confirmación en ~30 seg.')
    onClose()
  }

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
      <div className="bg-white rounded-[10px] p-5 w-[440px] max-w-[90%] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[13px] font-semibold text-gray-900">
            Confirmar bloqueo · IMEI {alerta.imei}
          </h2>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Warning box si critica */}
        {alerta.estado === 'critica' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-[11px] text-red-800 mb-3">
            Score IA {alerta.scoreIA} · {alerta.tipo}
          </div>
        )}

        {/* Grid de datos */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <InfoCell label="IMEI"      value={alerta.imei} />
          <InfoCell label="Penal"     value={alerta.penal} />
          <InfoCell label="Operador"  value={alerta.operador} />
          <InfoCell label="Estado"    value={alerta.estado.toUpperCase()} />
          <InfoCell label="RUC/Causa" value={alerta.ruc} />
          <InfoCell label="Fiscal"    value={alerta.fiscal} />
        </div>

        {/* Botones */}
        <div className="flex gap-2 justify-end">
          {alerta.estado === 'critica' && (
            <>
              <button
                onClick={handleBloquear}
                className="bg-red-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded hover:bg-red-700 transition-colors"
              >
                Confirmar bloqueo OABI
              </button>
              <button
                onClick={onClose}
                className="bg-amber-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded hover:bg-amber-600 transition-colors"
              >
                Mover a lista gris
              </button>
            </>
          )}
          {alerta.estado === 'monitoreo' && (
            <button
              onClick={onClose}
              className="bg-amber-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded hover:bg-amber-600 transition-colors"
            >
              Confirmar lista gris
            </button>
          )}
          {alerta.estado === 'nueva' && (
            <button
              onClick={onClose}
              className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-3 py-1.5 rounded hover:bg-gray-200 transition-colors"
            >
              Revisar
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-white border border-black/10 text-gray-500 text-[11px] font-medium px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}
