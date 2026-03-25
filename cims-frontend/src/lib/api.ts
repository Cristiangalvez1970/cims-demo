const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api'

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `HTTP ${res.status}`)
  }
  const json = await res.json()
  return json.data as T
}

export type DashboardKPIs = {
  bloqueados: number
  listaGris: number
  listaBlanca: number
  penalesActivos: number
  alertasCriticas: number
  cobertura: number
}

export type ApiAlerta = {
  id: string
  hora: string
  tipo: string
  imei: string
  penal: string
  scoreIA: number
  estado: string
  esLlamada: boolean
}

export type WeeklyActivity = {
  dia: string
  llamadas: number
  datos: number
  evasion: number
}

export const getDashboardKPIs = () => apiFetch<DashboardKPIs>('/dashboard/kpis')
export const getAlertasRecientes = () => apiFetch<ApiAlerta[]>('/dashboard/alertas-recientes')
export const getActividadSemanal = () => apiFetch<WeeklyActivity[]>('/dashboard/actividad-semanal')

// ─── Alertas módulo ──────────────────────────────────────────
export type AlertaEstado = 'critica' | 'monitoreo' | 'nueva'

export type Alerta = {
  id: string
  hora: string
  tipo: string
  imei: string
  penal: string
  scoreIA: number
  estado: AlertaEstado
  operador?: string
  ruc?: string
  fiscal?: string
}

export type AlertasFiltros = {
  estado?: AlertaEstado
  limit?: number
}

export const getAlertas = (filtros?: AlertasFiltros) => {
  const params = new URLSearchParams()
  if (filtros?.estado) params.set('estado', filtros.estado)
  if (filtros?.limit) params.set('limit', String(filtros.limit))
  const qs = params.toString()
  return apiFetch<Alerta[]>(`/alertas${qs ? '?' + qs : ''}`)
}

// ─── Dispositivos módulo ─────────────────────────────────────
export type ListaTipo = 'negra' | 'gris' | 'blanca'

export type Dispositivo = {
  imei: string
  imsiCount: number
  imsis?: string[]
  alias: string
  esRecluso: boolean
  penal: string
  pabellon: string
  lista: ListaTipo
  scoreIA: number | null
  ultimaActividad: string
  operador?: string
  primeraDeteccion?: string
}

export type DispositivosFiltros = { lista?: ListaTipo; limit?: number }

export const getDispositivos = (filtros?: DispositivosFiltros) => {
  const params = new URLSearchParams()
  if (filtros?.lista) params.set('lista', filtros.lista)
  if (filtros?.limit) params.set('limit', String(filtros.limit))
  const qs = params.toString()
  return apiFetch<Dispositivo[]>(`/dispositivos${qs ? '?' + qs : ''}`)
}

export const getDispositivoByImei = (imei: string) =>
  apiFetch<Dispositivo>(`/dispositivos/${encodeURIComponent(imei)}`)

// ─── Penales módulo ──────────────────────────────────────────
export type Penal = {
  id: string
  nombre: string
  region: string
  internos: number
  negra: number
  gris: number
  blanca: number
  cobertura: number
  lat: number
  lng: number
  alertasActivas?: number
  operadores?: string[]
  bandas?: string[]
}

export const getPenales = () => apiFetch<Penal[]>('/penales')
export const getPenalById = (id: string) => apiFetch<Penal>(`/penales/${id}`)

// ─── Inteligencia ────────────────────────────────────────────
export type TerminalGris = {
  imei: string
  recluso: string
  ruc: string
  fiscal: string
  observacionIA: string
  observacionTipo: 'warning' | 'info' | 'neutral'
  desde: string
  penal: string
}

export type ContactoExterno = {
  numero: string
  internosCount: number
  riesgo: 'alto' | 'medio' | 'bajo'
  internos: string[]
}

export const getListaGris = () => apiFetch<TerminalGris[]>('/intel/lista-gris')
export const getContactosRed = () => apiFetch<ContactoExterno[]>('/intel/contactos-red')

// ─── RBAC ────────────────────────────────────────────────────
export type RolId = 'noc' | 'fiscal' | 'gen' | 'pj' | 'pdi' | 'admin'

export type Rol = {
  id: RolId
  nombre: string
  organismo: string
  usuariosCount: number
  icono: string
}

export type PermisoModulo = {
  modulo: string
  descripcion: string
  noc: 0 | 1 | 2
  fiscal: 0 | 1 | 2
  gen: 0 | 1 | 2
  pj: 0 | 1 | 2
  pdi: 0 | 1 | 2
  admin: 0 | 1 | 2
}

export type Usuario = {
  nombre: string
  iniciales: string
  rolId: RolId
  organismo: string
  penales: string
  permisos: string[]
  activo: boolean
  ultimaSesion: string
}

export const getRoles = () => apiFetch<Rol[]>('/rbac/roles')
export const getPermisos = () => apiFetch<PermisoModulo[]>('/rbac/permisos')
export const getUsuarios = () => apiFetch<Usuario[]>('/rbac/usuarios')

// ─── Auditoría ───────────────────────────────────────────────
export type LogEntry = {
  timestamp: string
  action: string
  detail: string
  who: string
  whoType: 'ia' | 'user' | 'system' | 'api'
  ip?: string
}

export type SesionActiva = {
  nombre: string
  rol: string
  desde: string
  ip: string
  activo: boolean
}

export const getAuditLog = () => apiFetch<LogEntry[]>('/audit/log')
export const getSesiones = () => apiFetch<SesionActiva[]>('/audit/sesiones')
