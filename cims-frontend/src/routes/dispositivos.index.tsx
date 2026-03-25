import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { useAppStore } from '@/store/useAppStore'
import { useDispositivos } from '@/hooks/useDispositivos'
import { SectionCard } from '@/components/ui/SectionCard'
import { FilterChip } from '@/components/ui/FilterChip'
import { ScoreBadge } from '@/components/ui/ScoreBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { DataTable } from '@/components/ui/DataTable'
import { DispositivoModal } from '@/components/ui/DispositivoModal'
import type { Dispositivo, ListaTipo } from '@/lib/api'

export const Route = createFileRoute('/dispositivos/')({
  component: ListaNegraPage,
})

// ─── Componente compartido ────────────────────────────────────
export function DispositivosView({
  pageId,
  section,
  title,
  initialLista = 'todos',
}: {
  pageId: string
  section: string
  title: string
  initialLista?: ListaTipo | 'todos'
}) {
  useEffect(() => {
    useAppStore.getState().setPage(pageId, section, title)
  }, [pageId, section, title])

  const { data, isLoading, filtroLista, setFiltroLista, busqueda, setBusqueda } =
    useDispositivos(initialLista)

  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<Dispositivo | null>(null)

  const columns: ColumnDef<Dispositivo>[] = [
    {
      header: 'IMEI',
      accessorKey: 'imei',
      cell: ({ row }) => (
        <code className="text-[10px] text-gray-500 font-mono">{row.original.imei}</code>
      ),
    },
    {
      header: 'IMSI(s)',
      accessorKey: 'imsiCount',
      size: 64,
      cell: ({ row }) => {
        const d = row.original
        const color =
          d.lista === 'negra' ? 'text-red-600' :
          d.lista === 'gris'  ? 'text-amber-600' :
                                'text-gray-400'
        return <span className={`font-mono text-[10px] ${color}`}>×{d.imsiCount}</span>
      },
    },
    {
      header: 'Alias',
      accessorKey: 'alias',
      cell: ({ row }) => (
        <span className={row.original.esRecluso ? 'font-medium' : 'text-gray-400'}>
          {row.original.alias}
        </span>
      ),
    },
    {
      header: 'Penal · Pabellón',
      id: 'penal',
      cell: ({ row }) => `${row.original.penal} · ${row.original.pabellon}`,
    },
    {
      header: 'Lista',
      accessorKey: 'lista',
      size: 80,
      cell: ({ row }) => <StatusBadge estado={row.original.lista} />,
    },
    {
      header: 'Score',
      accessorKey: 'scoreIA',
      size: 100,
      cell: ({ row }) =>
        row.original.scoreIA !== null ? (
          <ScoreBadge score={row.original.scoreIA!} />
        ) : (
          <span className="text-green-600 font-medium text-xs">—</span>
        ),
    },
    {
      header: 'Última actividad',
      accessorKey: 'ultimaActividad',
      cell: ({ row }) => (
        <span className="text-[11px] text-gray-400">{row.original.ultimaActividad}</span>
      ),
    },
  ]

  return (
    <div className="p-5 space-y-3">
      {/* Filtros + búsqueda */}
      <div className="flex items-center gap-2 flex-wrap">
        <FilterChip
          label="Todos"
          active={filtroLista === 'todos'}
          onClick={() => setFiltroLista('todos')}
        />
        <FilterChip
          label="Lista negra"
          active={filtroLista === 'negra'}
          onClick={() => setFiltroLista('negra')}
        />
        <FilterChip
          label="Lista gris"
          active={filtroLista === 'gris'}
          onClick={() => setFiltroLista('gris')}
        />
        <FilterChip
          label="Lista blanca"
          active={filtroLista === 'blanca'}
          onClick={() => setFiltroLista('blanca')}
        />
        <div className="ml-auto">
          <input
            type="text"
            placeholder="Buscar IMEI o alias..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-52 text-[11px] px-3 py-1.5 border border-black/10 rounded-md outline-none focus:border-blue-400 bg-white text-gray-700 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Tabla */}
      <SectionCard
        title="Registro de terminales IMEI/IMSI"
        subtitle={`${data?.length ?? 0} dispositivos detectados · 9 penales`}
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

      <DispositivoModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        dispositivo={selected}
      />
    </div>
  )
}

// ─── Ruta /dispositivos/ (índice = lista negra) ───────────────
function ListaNegraPage() {
  return (
    <DispositivosView
      pageId="lista-negra"
      section="Operaciones"
      title="Lista negra"
      initialLista="todos"
    />
  )
}
