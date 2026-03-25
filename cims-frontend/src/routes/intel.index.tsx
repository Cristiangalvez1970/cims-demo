import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { useAppStore } from '@/store/useAppStore'
import { useIntel } from '@/hooks/useIntel'
import { SectionCard } from '@/components/ui/SectionCard'
import { DataTable } from '@/components/ui/DataTable'
import { ContactoRow } from '@/components/ui/ContactoRow'
import type { TerminalGris } from '@/lib/api'

export const Route = createFileRoute('/intel/')({
  component: MonitoreoPage,
})

const colsListaGris: ColumnDef<TerminalGris>[] = [
  {
    header: 'IMEI',
    accessorKey: 'imei',
    cell: ({ row }) => <code className="text-[10px] text-gray-500">{row.original.imei}</code>,
  },
  {
    header: 'Recluso',
    accessorKey: 'recluso',
    cell: ({ row }) => <strong>{row.original.recluso}</strong>,
  },
  {
    header: 'RUC',
    accessorKey: 'ruc',
    cell: ({ row }) => <span className="text-[10px] text-gray-400">{row.original.ruc}</span>,
  },
  { header: 'Fiscal', accessorKey: 'fiscal' },
  {
    header: 'Observación IA',
    accessorKey: 'observacionIA',
    cell: ({ row }) => {
      const color =
        row.original.observacionTipo === 'warning' ? 'text-amber-600' :
        row.original.observacionTipo === 'info'    ? 'text-blue-600'  :
                                                      'text-gray-400'
      return <span className={`text-[10px] ${color}`}>{row.original.observacionIA}</span>
    },
  },
  {
    header: 'Desde',
    accessorKey: 'desde',
    cell: ({ row }) => <span className="text-[10px] text-gray-400">{row.original.desde}</span>,
  },
]

export default function MonitoreoPage() {
  useEffect(() => {
    useAppStore.getState().setPage('monitoreo', 'Inteligencia', 'Monitoreo pasivo')
  }, [])

  const { listaGris, contactosRed } = useIntel()

  return (
    <div className="p-5 space-y-4">
      <div className="grid grid-cols-[1.4fr_1fr] gap-3">

        {/* Lista gris */}
        <SectionCard
          title="Lista gris · monitoreo pasivo"
          subtitle="Sin bloqueo · generando inteligencia para MP y PDI"
        >
          <DataTable
            columns={colsListaGris}
            data={listaGris.data ?? []}
            isLoading={listaGris.isLoading}
          />
        </SectionCard>

        {/* Red de contactos */}
        <SectionCard
          title="Red de contactos externos"
          subtitle="Números con múltiples internos involucrados"
        >
          {contactosRed.data?.map((c) => (
            <ContactoRow key={c.numero} contacto={c} />
          ))}
          <button
            onClick={() =>
              window.open('mailto:noc@mquest.cl?subject=Análisis red CIMS', '_blank')
            }
            className="mt-3 w-full py-2 bg-[var(--navy)] text-white rounded-md text-[11px] font-medium cursor-pointer hover:opacity-90 transition-opacity"
          >
            Analizar red con IA ↗
          </button>
        </SectionCard>

      </div>
    </div>
  )
}
