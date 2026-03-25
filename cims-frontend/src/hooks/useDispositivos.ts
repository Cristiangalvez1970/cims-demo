import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getDispositivos } from '@/lib/api'
import type { ListaTipo } from '@/lib/api'

export function useDispositivos(initialFiltro: ListaTipo | 'todos' = 'todos') {
  const [filtroLista, setFiltroLista] = useState<ListaTipo | 'todos'>(initialFiltro)
  const [busqueda, setBusqueda] = useState('')

  const query = useQuery({
    queryKey: ['dispositivos', filtroLista],
    queryFn: () =>
      getDispositivos(filtroLista !== 'todos' ? { lista: filtroLista } : undefined),
    staleTime: 30_000,
  })

  const data = query.data?.filter(
    (d) =>
      busqueda === '' ||
      d.imei.includes(busqueda) ||
      d.alias.toLowerCase().includes(busqueda.toLowerCase()),
  )

  return { ...query, data, filtroLista, setFiltroLista, busqueda, setBusqueda }
}
