export type NavChild = {
  id: string
  label: string
  path: string
  badge?: number
}

export type NavItem = {
  id: string
  label: string
  icon: string
  section: string
  path?: string
  badge?: number
  children?: NavChild[]
}

export const NAV_SECTIONS = ['Operaciones', 'Inteligencia', 'Administración'] as const

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard general',
    icon: 'grid',
    section: 'Inicio',
    path: '/dashboard',
  },
  {
    id: 'alertas',
    label: 'Alertas',
    icon: 'bell',
    section: 'Operaciones',
    badge: 7,
    children: [
      { id: 'alertas-ia',   label: 'Alertas IA', path: '/alertas' },
      { id: 'alertas-hist', label: 'Historial',  path: '/alertas/historial' },
    ],
  },
  {
    id: 'dispositivos',
    label: 'Dispositivos',
    icon: 'smartphone',
    section: 'Operaciones',
    children: [
      { id: 'lista-negra',  label: 'Lista negra',  path: '/dispositivos' },
      { id: 'lista-gris',   label: 'Lista gris',   path: '/dispositivos/gris' },
      { id: 'lista-blanca', label: 'Lista blanca', path: '/dispositivos/blanca' },
    ],
  },
  {
    id: 'penales',
    label: 'Penales',
    icon: 'building',
    section: 'Operaciones',
    children: [
      { id: 'penales-list', label: 'Listado de recintos', path: '/penales' },
      { id: 'mapa',         label: 'Mapa · cobertura',    path: '/penales/mapa' },
    ],
  },
  {
    id: 'monitoreo',
    label: 'Monitoreo pasivo',
    icon: 'eye',
    section: 'Inteligencia',
    path: '/intel',
  },
  {
    id: 'red-contactos',
    label: 'Red de contactos',
    icon: 'network',
    section: 'Inteligencia',
    path: '/intel/red',
  },
  {
    id: 'control-accesos',
    label: 'Control de accesos',
    icon: 'shield',
    section: 'Administración',
    path: '/accesos',
  },
  {
    id: 'auditoria',
    label: 'Auditoría y logs',
    icon: 'file-text',
    section: 'Administración',
    path: '/auditoria',
  },
]
