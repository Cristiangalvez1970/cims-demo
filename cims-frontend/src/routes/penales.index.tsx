import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { usePenales } from '@/hooks/usePenales'
import { SectionCard } from '@/components/ui/SectionCard'
import { PenalCard } from '@/components/ui/PenalCard'
import { PenalDetailPanel } from '@/components/ui/PenalDetailPanel'

export const Route = createFileRoute('/penales/')({
  component: PenalesListPage,
})

export default function PenalesListPage() {
  useEffect(() => {
    useAppStore.getState().setPage('penales-list', 'Operaciones', 'Listado de recintos')
  }, [])

  const { data, isLoading, selected, setSelected } = usePenales()

  if (isLoading) {
    return (
      <div className="p-5 grid grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="h-32 bg-gray-100 rounded-[9px] animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="p-5 space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {data?.map((p) => (
          <PenalCard key={p.id} penal={p} onClick={() => setSelected(p)} />
        ))}
      </div>

      {selected && (
        <SectionCard title="Detalle del recinto">
          <PenalDetailPanel penal={selected} onClose={() => setSelected(null)} />
        </SectionCard>
      )}
    </div>
  )
}
