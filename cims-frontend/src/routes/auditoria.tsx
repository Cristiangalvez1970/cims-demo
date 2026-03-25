import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useAudit } from '@/hooks/useAudit'
import { SectionCard } from '@/components/ui/SectionCard'
import { LogLine } from '@/components/audit/LogLine'
import { SesionRow } from '@/components/audit/SesionRow'
import { RolBadge } from '@/components/rbac/RolBadge'

export const Route = createFileRoute('/auditoria')({
  component: AuditoriaPage,
})

const ROLES_REF = [
  { id: 'noc',    nombre: 'NOC Operador'  },
  { id: 'fiscal', nombre: 'Fiscal MP'     },
  { id: 'gen',    nombre: 'Inspector GEN' },
  { id: 'pj',     nombre: 'Juez / PJ'    },
  { id: 'pdi',    nombre: 'Analista PDI'  },
  { id: 'admin',  nombre: 'Superadmin'    },
] as const

export default function AuditoriaPage() {
  useEffect(() => {
    useAppStore.getState().setPage('auditoria', 'Administración', 'Auditoría y logs')
  }, [])

  const { log, sesiones } = useAudit()

  return (
    <div className="p-5">
      <div className="grid grid-cols-[1.5fr_1fr] gap-3">

        {/* Log principal */}
        <SectionCard
          title="Log de auditoría · tiempo real"
          subtitle="Quién · qué · cuándo · compatible con SIEM"
        >
          <div className="space-y-0 font-mono overflow-x-auto">
            {log.isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-6 bg-gray-100 rounded animate-pulse mb-1" />
                ))
              : log.data?.map((entry, i) => <LogLine key={i} entry={entry} />)
            }
          </div>
        </SectionCard>

        {/* Panel derecho */}
        <div className="space-y-3">
          <SectionCard title="Sesiones activas">
            {sesiones.isLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-10 bg-gray-100 rounded animate-pulse mb-1" />
                ))
              : sesiones.data?.map((s, i) => <SesionRow key={i} sesion={s} />)
            }
          </SectionCard>

          <SectionCard title="Roles en sesión">
            <div className="flex flex-wrap gap-1.5">
              {ROLES_REF.map((r) => (
                <RolBadge
                  key={r.id}
                  rolId={r.id}
                  roles={ROLES_REF as unknown as import('@/lib/api').Rol[]}
                />
              ))}
            </div>
          </SectionCard>
        </div>

      </div>
    </div>
  )
}
