import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { useAppStore } from '@/store/useAppStore'
import { useRBAC } from '@/hooks/useRBAC'
import { SectionCard } from '@/components/ui/SectionCard'
import { DataTable } from '@/components/ui/DataTable'
import { RolCard } from '@/components/rbac/RolCard'
import { PermisoMatrix } from '@/components/rbac/PermisoMatrix'
import { Avatar } from '@/components/rbac/Avatar'
import { RolBadge } from '@/components/rbac/RolBadge'
import { PermisoPill } from '@/components/rbac/PermisoPill'
import type { Usuario } from '@/lib/api'

export const Route = createFileRoute('/accesos')({
  component: AccesosPage,
})

export default function AccesosPage() {
  useEffect(() => {
    useAppStore.getState().setPage('control-accesos', 'Administración', 'Control de accesos')
  }, [])

  const { roles, permisos, usuarios, rolSeleccionado, setRolSeleccionado } = useRBAC()
  const rolesData = roles.data ?? []

  const colsUsuarios: ColumnDef<Usuario>[] = [
    {
      header: 'Usuario',
      id: 'usuario',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Avatar iniciales={row.original.iniciales} rolId={row.original.rolId} />
          <span className="font-medium text-[12px]">{row.original.nombre}</span>
        </div>
      ),
    },
    {
      header: 'Rol',
      accessorKey: 'rolId',
      cell: ({ row }) => <RolBadge rolId={row.original.rolId} roles={rolesData} />,
    },
    {
      header: 'Organismo',
      accessorKey: 'organismo',
      cell: ({ row }) => <span className="text-[11px] text-gray-500">{row.original.organismo}</span>,
    },
    {
      header: 'Penales',
      accessorKey: 'penales',
      cell: ({ row }) => <span className="text-[11px] text-gray-500">{row.original.penales}</span>,
    },
    {
      header: 'Permisos',
      id: 'permisos',
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.permisos.map((p) => (
            <PermisoPill key={p} permiso={p} />
          ))}
        </div>
      ),
    },
    {
      header: 'Estado',
      id: 'estado',
      cell: ({ row }) => (
        <span
          className={`flex items-center gap-1.5 text-[11px] ${row.original.activo ? 'text-green-600' : 'text-gray-400'}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${row.original.activo ? 'bg-green-500' : 'bg-gray-300'}`}
          />
          {row.original.activo ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      header: 'Última sesión',
      accessorKey: 'ultimaSesion',
      cell: ({ row }) => (
        <span className="text-[11px] text-gray-400">{row.original.ultimaSesion}</span>
      ),
    },
  ]

  return (
    <div className="p-5 space-y-4">

      {/* Grid de roles */}
      <div className="grid grid-cols-6 gap-2">
        {rolesData.map((r) => (
          <RolCard
            key={r.id}
            rol={r}
            selected={rolSeleccionado === r.id}
            onClick={() => setRolSeleccionado(rolSeleccionado === r.id ? null : r.id)}
          />
        ))}
      </div>

      {/* Matriz de permisos */}
      <SectionCard title="Matriz de permisos · todos los roles">
        <div className="overflow-x-auto">
          <PermisoMatrix permisos={permisos.data ?? []} />
        </div>
      </SectionCard>

      {/* Tabla de usuarios */}
      <SectionCard title="Usuarios del sistema">
        <DataTable
          columns={colsUsuarios}
          data={usuarios.data ?? []}
          isLoading={usuarios.isLoading}
        />
      </SectionCard>

    </div>
  )
}
