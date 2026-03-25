import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useIntel } from '@/hooks/useIntel'
import { SectionCard } from '@/components/ui/SectionCard'
import { StatusBadge } from '@/components/ui/StatusBadge'

export const Route = createFileRoute('/intel/red')({
  component: RedContactosPage,
})

export default function RedContactosPage() {
  useEffect(() => {
    useAppStore.getState().setPage('red-contactos', 'Inteligencia', 'Red de contactos')
  }, [])

  const { contactosRed } = useIntel()

  return (
    <div className="p-5">
      <SectionCard
        title="Red de contactos externos · análisis completo"
        subtitle="Números externos contactados por múltiples internos"
      >
        {contactosRed.data?.map((c) => (
          <div
            key={c.numero}
            className="flex items-start gap-3 py-3 border-b border-black/[0.06] last:border-0"
          >
            <code className="text-[11px] text-gray-500 w-36 flex-shrink-0 pt-0.5 font-mono">
              {c.numero}
            </code>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <StatusBadge
                  estado={
                    c.riesgo === 'alto'  ? 'critica'   :
                    c.riesgo === 'medio' ? 'monitoreo' : 'nueva'
                  }
                />
                <span className="text-[11px] text-gray-500">
                  {c.internosCount} interno(s) vinculado(s)
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {c.internos.map((i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </SectionCard>
    </div>
  )
}
