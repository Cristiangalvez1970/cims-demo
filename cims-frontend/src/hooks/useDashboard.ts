import { useQuery } from '@tanstack/react-query'
import { getDashboardKPIs, getAlertasRecientes, getActividadSemanal } from '@/lib/api'

export function useDashboard() {
  const kpis = useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: getDashboardKPIs,
    staleTime: 30_000,
  })
  const alertas = useQuery({
    queryKey: ['alertas-recientes'],
    queryFn: getAlertasRecientes,
    staleTime: 15_000,
  })
  const actividad = useQuery({
    queryKey: ['actividad-semanal'],
    queryFn: getActividadSemanal,
    staleTime: 60_000,
  })
  return { kpis, alertas, actividad }
}
