import type { ApiAlerta } from '@/lib/api'

interface AlertRowProps {
  alerta: ApiAlerta
}

const estadoColor: Record<string, string> = {
  critica:   'bg-[var(--danger)]',
  monitoreo: 'bg-[var(--warning)]',
  nueva:     'bg-gray-400',
}

const tipoLabel: Record<string, string> = {
  llamada_bloqueada: 'Llamada bloqueada',
  sms_bloqueado:     'SMS bloqueado',
  nuevo_dispositivo: 'Nuevo dispositivo',
  cambio_sim:        'Cambio SIM',
}

export function AlertRow({ alerta }: AlertRowProps) {
  const colorClass = estadoColor[alerta.estado] ?? 'bg-gray-400'
  const label = tipoLabel[alerta.tipo] ?? alerta.tipo

  return (
    <div className="flex items-start gap-2 py-[6px] border-b border-black/[0.04] last:border-0">
      <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-[3px] ${colorClass}`} />
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-medium text-gray-800 truncate">{label}</div>
        <div className="text-[10px] text-gray-400 mt-0.5 truncate">
          {alerta.imei} · {alerta.penal} · IA {alerta.scoreIA}%
        </div>
      </div>
      <span className="text-[10px] text-gray-400 flex-shrink-0">{alerta.hora}</span>
    </div>
  )
}
