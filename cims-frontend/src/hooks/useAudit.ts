import { useQuery } from '@tanstack/react-query'
import { getAuditLog, getSesiones } from '@/lib/api'

export function useAudit() {
  const log = useQuery({
    queryKey: ['audit-log'],
    queryFn: getAuditLog,
    staleTime: 10_000,
    refetchInterval: 30_000,
  })
  const sesiones = useQuery({
    queryKey: ['audit-sesiones'],
    queryFn: getSesiones,
    staleTime: 30_000,
  })
  return { log, sesiones }
}
