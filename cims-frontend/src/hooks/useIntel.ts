import { useQuery } from '@tanstack/react-query'
import { getListaGris, getContactosRed } from '@/lib/api'

export function useIntel() {
  const listaGris = useQuery({
    queryKey: ['intel-lista-gris'],
    queryFn: getListaGris,
    staleTime: 30_000,
  })
  const contactosRed = useQuery({
    queryKey: ['intel-contactos-red'],
    queryFn: getContactosRed,
    staleTime: 30_000,
  })
  return { listaGris, contactosRed }
}
