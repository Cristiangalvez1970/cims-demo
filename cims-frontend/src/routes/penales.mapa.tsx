import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { usePenales } from '@/hooks/usePenales'
import { SectionCard } from '@/components/ui/SectionCard'
import { FilterChip } from '@/components/ui/FilterChip'
import { PenalDetailPanel } from '@/components/ui/PenalDetailPanel'
import { PenalesMap } from '@/components/maps/PenalesMap'

export const Route = createFileRoute('/penales/mapa')({
  component: PenalesMapaPage,
})

export default function PenalesMapaPage() {
  useEffect(() => {
    useAppStore.getState().setPage('mapa', 'Operaciones', 'Mapa · cobertura')
  }, [])

  const [show4G, setShow4G] = useState(true)
  const [show5G, setShow5G] = useState(true)
  const { data, isLoading, selected, setSelected } = usePenales()

  return (
    <div className="p-5">
      <div className="grid grid-cols-[1fr_280px] gap-3">

        {/* ── Mapa ── */}
        <SectionCard title="Mapa de penales · cobertura celular">
          {/* Filtros sobre el mapa */}
          <div className="flex gap-2 mb-3 flex-wrap">
            <FilterChip label="Todos"       active={true}  onClick={() => {}} />
            <FilterChip label="Con alertas" active={false} onClick={() => {}} />
            <div className="ml-auto flex gap-2">
              <FilterChip label="4G" active={show4G} onClick={() => setShow4G(!show4G)} />
              <FilterChip label="5G" active={show5G} onClick={() => setShow5G(!show5G)} />
            </div>
          </div>

          {/* Leyenda */}
          <div className="flex gap-4 mb-3 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              Penal con alerta activa
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
              Penal sin alertas
            </span>
          </div>

          {!isLoading && <PenalesMap penales={data ?? []} onSelect={setSelected} />}
        </SectionCard>

        {/* ── Panel lateral ── */}
        <div className="space-y-3">
          {/* KPIs resumen */}
          <SectionCard title="Resumen">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-gray-50 rounded p-2">
                <div className="text-lg font-semibold text-gray-900">{data?.length ?? 0}</div>
                <div className="text-[10px] text-gray-500">penales</div>
              </div>
              <div className="bg-red-50 rounded p-2">
                <div className="text-lg font-semibold text-red-600">
                  {data?.filter((p) => (p.alertasActivas ?? 0) > 0).length ?? 0}
                </div>
                <div className="text-[10px] text-gray-500">con alertas</div>
              </div>
              <div className="bg-blue-50 rounded p-2">
                <div className="text-lg font-semibold text-blue-700">4</div>
                <div className="text-[10px] text-gray-500">operadores</div>
              </div>
              <div className="bg-green-50 rounded p-2">
                <div className="text-lg font-semibold text-green-700">
                  {data
                    ? Math.round(data.reduce((a, p) => a + p.cobertura, 0) / data.length)
                    : 0}%
                </div>
                <div className="text-[10px] text-gray-500">cobertura prom.</div>
              </div>
            </div>
          </SectionCard>

          {/* Lista scrollable */}
          <SectionCard title="Recintos">
            <div className="space-y-0.5 max-h-[360px] overflow-y-auto pr-1">
              {data?.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={[
                    'flex items-center gap-2 px-2 py-2 rounded cursor-pointer text-[11px] transition-colors hover:bg-blue-50',
                    selected?.id === p.id ? 'bg-blue-50 font-medium' : '',
                  ].join(' ')}
                >
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${(p.alertasActivas ?? 0) > 0 ? 'bg-red-500' : 'bg-blue-500'}`}
                  />
                  <span className="flex-1 truncate text-gray-800">{p.nombre}</span>
                  <span className="text-gray-400 text-[10px]">{p.region.split(',')[0]}</span>
                  {(p.alertasActivas ?? 0) > 0 && (
                    <span className="text-red-600 font-bold text-[9px]">!</span>
                  )}
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Detalle del seleccionado */}
          <PenalDetailPanel penal={selected} onClose={() => setSelected(null)} />
        </div>

      </div>
    </div>
  )
}
