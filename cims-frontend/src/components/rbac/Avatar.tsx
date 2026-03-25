import type { RolId } from '@/lib/api'

const rolColors: Record<RolId, string> = {
  noc:    'bg-blue-100 text-blue-800',
  fiscal: 'bg-green-100 text-green-800',
  gen:    'bg-amber-100 text-amber-800',
  pj:     'bg-purple-100 text-purple-800',
  pdi:    'bg-pink-100 text-pink-800',
  admin:  'bg-red-100 text-red-800',
}

interface AvatarProps {
  iniciales: string
  rolId: RolId
}

export function Avatar({ iniciales, rolId }: AvatarProps) {
  return (
    <div
      className={`w-[26px] h-[26px] rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 ${rolColors[rolId] ?? 'bg-gray-100 text-gray-600'}`}
    >
      {iniciales}
    </div>
  )
}
