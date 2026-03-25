import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useDashboard } from '@/hooks/useDashboard'
import { KpiCard } from '@/components/ui/KpiCard'
import { SectionCard } from '@/components/ui/SectionCard'
import { AlertRow } from '@/components/ui/AlertRow'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LegendDot } from '@/components/ui/LegendDot'
import { ActividadChart } from '@/components/charts/ActividadChart'
import { DistribucionDonut } from '@/components/charts/DistribucionDonut'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

// ─── Skeleton ────────────────────────────────────────────────
function KpiSkeleton() {
  return (
    <div className="bg-white border border-black/[0.08] rounded-[9px] p-3 border-l-[3px] border-l-gray-200 animate-pulse">
      <div className="h-2.5 w-24 bg-gray-100 rounded mb-2" />
      <div className="h-7 w-16 bg-gray-100 rounded mb-1" />
      <div className="h-2 w-20 bg-gray-100 rounded" />
    </div>
  )
}

function CardSkeleton({ height = 180 }: { height?: number }) {
  return (
    <div
      className="bg-white border border-black/[0.08] rounded-[9px] p-3 animate-pulse"
      style={{ height }}
    >
      <div className="h-3 w-32 bg-gray-100 rounded mb-3" />
      <div className="h-full bg-gray-100 rounded" />
    </div>
  )
}

// ─── Página principal ────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate()

  useEffect(() => {
    useAppStore.getState().setPage('dashboard', 'Inicio', 'Dashboard general')
  }, [])

  const { kpis, alertas, actividad } = useDashboard()

  // Error global
  if (kpis.isError) {
    return (
      <div className="p-5">
        <div className="bg-red-50 border border-red-200 rounded-[9px] p-4 text-[13px] text-red-700">
          Error al cargar el dashboard: {kpis.error?.message}
        </div>
      </div>
    )
  }

  const k = kpis.data
  const al = alertas.data ?? []
  const act = actividad.data ?? []

  return (
    <div className="p-5 space-y-4">

      {/* ── Fila 1: KPIs ── */}
      <div className="grid grid-cols-4 gap-[10px]">
        {kpis.isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <KpiSkeleton key={i} />)
        ) : k ? (
          <>
            <KpiCard label="Bloqueados activos"     value={k.bloqueados}      delta="+34 esta semana"         deltaType="up"      accent="danger"  />
            <KpiCard label="Lista gris · monitoreo" value={k.listaGris}       delta="+12 esta semana"         deltaType="up"      accent="warning" />
            <KpiCard label="Lista blanca"           value={k.listaBlanca}     delta="Gendarmes + visitas"     deltaType="neutral" accent="success" />
            <KpiCard label="Penales activos"        value={k.penalesActivos}  delta="4 operadores"            deltaType="neutral" accent="info"    />
          </>
        ) : null}
      </div>

      {/* ── Fila 2: Gráfico barras + Donut ── */}
      <div className="grid grid-cols-[1.5fr_1fr] gap-3">
        {actividad.isLoading ? (
          <CardSkeleton height={220} />
        ) : (
          <SectionCard
            title="Actividad de bloqueos · 7 días"
            subtitle="Llamadas y datos bloqueados por día"
            action={{ label: 'Ver análisis ↗', onClick: () => navigate({ to: '/alertas' as '/' }) }}
          >
            <div className="flex gap-3 text-[10px] text-gray-500 mb-2">
              <LegendDot color="#185FA5" label="Llamadas bloq." />
              <LegendDot color="#d97706" label="Datos bloq." />
              <LegendDot color="#dc2626" label="Intentos evasión" />
            </div>
            <ActividadChart data={act} />
          </SectionCard>
        )}

        {kpis.isLoading ? (
          <CardSkeleton height={220} />
        ) : (
          <SectionCard title="Distribución por lista">
            <DistribucionDonut
              bloqueados={k?.bloqueados ?? 0}
              gris={k?.listaGris ?? 0}
              blanca={k?.listaBlanca ?? 0}
              sinClasificar={247}
            />
          </SectionCard>
        )}
      </div>

      {/* ── Fila 3: Alertas + Cobertura + IA ── */}
      <div className="grid grid-cols-3 gap-3">
        {alertas.isLoading ? (
          <CardSkeleton height={160} />
        ) : (
          <SectionCard
            title="Alertas recientes"
            action={{ label: 'Ver todas ↗', onClick: () => navigate({ to: '/alertas' as '/' }) }}
          >
            {al.slice(0, 3).map((a) => (
              <AlertRow key={a.id} alerta={a} />
            ))}
          </SectionCard>
        )}

        <SectionCard title="Cobertura por operador" subtitle="% terminales detectados">
          <ProgressBar label="Movistar Chile" value={94} />
          <ProgressBar label="Entel"          value={91} />
          <ProgressBar label="Claro"          value={88} />
          <ProgressBar label="WOM"            value={76} color="var(--warning)" />
        </SectionCard>

        <SectionCard title="Precisión modelo IA" subtitle="Últimos 30 días · v2.4">
          <ProgressBar label="Verdaderos positivos" value={93} color="var(--success)" />
          <ProgressBar label="Falsos positivos"     value={4}  color="var(--danger)"  />
          <ProgressBar label="Falsos negativos"     value={3}  color="var(--warning)" />
          <div className="mt-3 px-2 py-1.5 bg-green-50 rounded text-[10px] text-green-700 font-medium">
            F1-score 0.947 · 2.1M tickets de entrenamiento
          </div>
        </SectionCard>
      </div>

    </div>
  )
}
