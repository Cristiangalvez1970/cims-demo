import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { useAppStore } from '@/store/useAppStore'
import { useAlertas } from '@/hooks/useAlertas'
import { SectionCard } from '@/components/ui/SectionCard'
import { FilterChip } from '@/components/ui/FilterChip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { DataTable } from '@/components/ui/DataTable'
import { ActionModal } from '@/components/ui/ActionModal'
import type { Alerta } from '@/lib/api'

export const Route = createFileRoute('/alertas/')({
  component: AlertasIAPage,
})

export default function AlertasIAPage() {
  useEffect(() => {
    useAppStore.getState().setPage('alertas-ia', 'Operaciones', 'Alertas IA')
  }, [])

  const { data, isLoading, filtroEstado, setFiltroEstado } = useAlertas()
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<Alerta | null>(null)

  const columns: ColumnDef<Alerta>[] = [
    { header: 'Hora',     accessorKey: 'hora',    size: 110 },
    {
      header: 'Tipo',
      accessorKey: 'tipo',
      cell: ({ row }) => <strong className="font-medium">{row.original.tipo}</strong>,
    },
    {
      header: 'IMEI',
      accessorKey: 'imei',
      cell: ({ row }) => (
        <code className="text-[10px] text-gray-500">{row.original.imei}</code>
      ),
    },
    { header: 'Penal', accessorKey: 'penal' },
    {
      header: 'Score IA',
      accessorKey: 'scoreIA',
      cell: ({ row }) => <ScoreBadge score={row.original.scoreIA} />,
    },
    {
      header: 'Estado',
      accessorKey: 'estado',
      cell: ({ row }) => <StatusBadge estado={row.original.estado} />,
    },
    {
      header: 'Acción',
      id: 'accion',
      cell: ({ row }) => {
        const a = row.original
        const label =
          a.estado === 'critica'   ? 'Bloquear'  :
          a.estado === 'monitoreo' ? 'Lista gris' : 'Revisar'
        const cls =
          a.estado === 'critica'   ? 'bg-red-600 text-white'    :
          a.estado === 'monitoreo' ? 'bg-amber-500 text-white'  :
                                     'bg-gray-100 text-gray-600'
        return (
          <button
            className={`${cls} px-3 py-1 rounded text-[10px] font-semibold`}
            onClick={(e) => {
              e.stopPropagation()
              setSelected(a)
              setModalOpen(true)
            }}
          >
            {label}
          </button>
        )
      },
    },
  ]

  return (
    <div className="p-5 space-y-3">
      {/* Chips de filtro */}
      <div className="flex gap-2 flex-wrap">
        <FilterChip
          label={`Todas (${data?.length ?? 0})`}
          active={filtroEstado === 'todas'}
          onClick={() => setFiltroEstado('todas')}
        />
        <FilterChip
          label="Críticas (3)"
          active={filtroEstado === 'critica'}
          onClick={() => setFiltroEstado('critica')}
        />
        <FilterChip
          label="Monitoreo"
          active={filtroEstado === 'monitoreo'}
          onClick={() => setFiltroEstado('monitoreo')}
        />
        <FilterChip
          label="Nuevas"
          active={filtroEstado === 'nueva'}
          onClick={() => setFiltroEstado('nueva')}
        />
      </div>

      {/* Tabla */}
      <SectionCard
        title="Alertas IA"
        subtitle={`${data?.length ?? 0} alertas · actualizado hace <30s`}
      >
        <DataTable
          columns={columns}
          data={data ?? []}
          isLoading={isLoading}
          onRowClick={(row) => {
            setSelected(row)
            setModalOpen(true)
          }}
        />
      </SectionCard>

      {/* Modal */}
      <ActionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        alerta={selected}
      />
    </div>
  )
}
