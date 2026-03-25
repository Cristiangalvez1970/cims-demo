const permisoStyles: Record<string, string> = {
  'Ver':          'bg-blue-50 text-blue-800',
  'Bloquear':     'bg-red-50 text-red-800',
  'Gris':         'bg-amber-50 text-amber-800',
  'Inteligencia': 'bg-pink-50 text-pink-800',
  'Exportar':     'bg-purple-50 text-purple-800',
  'Blanca':       'bg-green-50 text-green-800',
  'Auditoría':    'bg-teal-50 text-teal-800',
  'Admin':        'bg-gray-100 text-gray-600',
}

interface PermisoPillProps {
  permiso: string
}

export function PermisoPill({ permiso }: PermisoPillProps) {
  const cls = permisoStyles[permiso] ?? 'bg-gray-50 text-gray-500'
  return (
    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${cls}`}>
      {permiso}
    </span>
  )
}
