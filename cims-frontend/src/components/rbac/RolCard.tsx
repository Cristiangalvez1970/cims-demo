import type { Rol } from '@/lib/api'

const rolBg: Record<string, string> = {
  noc:    'bg-blue-100',
  fiscal: 'bg-green-100',
  gen:    'bg-amber-100',
  pj:     'bg-purple-100',
  pdi:    'bg-pink-100',
  admin:  'bg-red-100',
}

const rolText: Record<string, string> = {
  noc:    'text-blue-800',
  fiscal: 'text-green-800',
  gen:    'text-amber-800',
  pj:     'text-purple-800',
  pdi:    'text-pink-800',
  admin:  'text-red-800',
}

interface RolCardProps {
  rol: Rol
  selected: boolean
  onClick: () => void
}

export function RolCard({ rol, selected, onClick }: RolCardProps) {
  return (
    <div
      onClick={onClick}
      className={[
        'rounded-[9px] p-3 text-center cursor-pointer transition-colors',
        selected
          ? 'border-2 border-[var(--navy)] bg-blue-50/30'
          : 'border border-black/[0.08] bg-white hover:border-blue-200',
      ].join(' ')}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-1.5 text-[15px] ${rolBg[rol.id] ?? 'bg-gray-100'}`}
      >
        {rol.icono}
      </div>
      <div className="text-[11px] font-semibold text-gray-800 leading-tight">{rol.nombre}</div>
      <div className="text-[9px] text-gray-500 mt-0.5 truncate">{rol.organismo}</div>
      <div className={`text-[11px] font-semibold mt-1 ${rolText[rol.id] ?? 'text-gray-600'}`}>
        {rol.usuariosCount} usuarios
      </div>
    </div>
  )
}
