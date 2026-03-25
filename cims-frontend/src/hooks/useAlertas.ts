import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAlertas } from '@/lib/api'
import type { AlertaEstado } from '@/lib/api'

export function useAlertas() {
  const [filtroEstado, setFiltroEstado] = useState<AlertaEstado | 'todas'>('todas')

  const query = useQuery({
    queryKey: ['alertas', filtroEstado],
    queryFn: () =>
      getAlertas(filtroEstado !== 'todas' ? { estado: filtroEstado } : undefined),
    staleTime: 15_000,
  })

  return { ...query, filtroEstado, setFiltroEstado }
}
