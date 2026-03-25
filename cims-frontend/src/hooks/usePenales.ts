import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getPenales } from '@/lib/api'
import type { Penal } from '@/lib/api'

export function usePenales() {
  const [selected, setSelected] = useState<Penal | null>(null)

  const query = useQuery({
    queryKey: ['penales'],
    queryFn: getPenales,
    staleTime: 60_000,
  })

  return { ...query, selected, setSelected }
}
