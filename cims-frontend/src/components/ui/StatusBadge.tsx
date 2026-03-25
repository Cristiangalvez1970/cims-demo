type StatusValue = 'critica' | 'monitoreo' | 'nueva' | 'negra' | 'gris' | 'blanca'

interface StatusBadgeProps {
  estado: StatusValue
}

const config: Record<StatusValue, { cls: string; label: string }> = {
  critica:   { cls: 'bg-red-100 text-red-800',    label: 'CRÍTICA'    },
  monitoreo: { cls: 'bg-amber-100 text-amber-800', label: 'MONITOREO' },
  nueva:     { cls: 'bg-blue-100 text-blue-800',   label: 'NUEVA'     },
  negra:     { cls: 'bg-red-100 text-red-800',     label: 'NEGRA'     },
  gris:      { cls: 'bg-amber-100 text-amber-800', label: 'GRIS'      },
  blanca:    { cls: 'bg-green-100 text-green-800', label: 'BLANCA'    },
}

export function StatusBadge({ estado }: StatusBadgeProps) {
  const { cls, label } = config[estado] ?? { cls: 'bg-gray-100 text-gray-600', label: estado.toUpperCase() }
  return (
    <span className={`${cls} text-[9px] font-bold tracking-wide uppercase px-2 py-0.5 rounded`}>
      {label}
    </span>
  )
}
