import type { RolId, Rol } from '@/lib/api'

const rolColors: Record<RolId, string> = {
  noc:    'bg-blue-100 text-blue-800',
  fiscal: 'bg-green-100 text-green-800',
  gen:    'bg-amber-100 text-amber-800',
  pj:     'bg-purple-100 text-purple-800',
  pdi:    'bg-pink-100 text-pink-800',
  admin:  'bg-red-100 text-red-800',
}

interface RolBadgeProps {
  rolId: RolId
  roles?: Rol[]
}

export function RolBadge({ rolId, roles }: RolBadgeProps) {
  const nombre = roles?.find((r) => r.id === rolId)?.nombre ?? rolId
  return (
    <span className={`text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${rolColors[rolId] ?? 'bg-gray-100 text-gray-600'}`}>
      {nombre}
    </span>
  )
}
