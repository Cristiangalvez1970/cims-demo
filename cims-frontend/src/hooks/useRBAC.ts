import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getRoles, getPermisos, getUsuarios } from '@/lib/api'
import type { RolId } from '@/lib/api'

export function useRBAC() {
  const [rolSeleccionado, setRolSeleccionado] = useState<RolId | null>(null)

  const roles = useQuery({ queryKey: ['rbac-roles'],    queryFn: getRoles,    staleTime: 300_000 })
  const permisos = useQuery({ queryKey: ['rbac-permisos'], queryFn: getPermisos, staleTime: 300_000 })
  const usuarios = useQuery({ queryKey: ['rbac-usuarios'], queryFn: getUsuarios, staleTime: 60_000 })

  return { roles, permisos, usuarios, rolSeleccionado, setRolSeleccionado }
}
