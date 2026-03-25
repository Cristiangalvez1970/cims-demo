import type { SesionActiva } from '@/lib/api'

interface SesionRowProps {
  sesion: SesionActiva
}

export function SesionRow({ sesion }: SesionRowProps) {
  return (
    <div className="flex items-start gap-2 py-1.5 border-b border-black/[0.04] last:border-0">
      <span
        className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${sesion.activo ? 'bg-green-500' : 'bg-gray-300'}`}
      />
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-medium text-gray-800">{sesion.nombre}</div>
        <div className="text-[10px] text-gray-400">{sesion.rol}</div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className="text-[10px] text-gray-500">Desde {sesion.desde}</div>
        <div className="text-[9px] text-gray-400 font-mono">{sesion.ip}</div>
      </div>
    </div>
  )
}
