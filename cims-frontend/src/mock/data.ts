// ============================================================
// CIMS Demo — Datos ficticios centralizados
// Todos los datos son 100% ficticios para propósitos de demo
// ============================================================

export type NivelRiesgo = 'bajo' | 'medio' | 'alto' | 'critico'
export type SeveridadAlerta = 'info' | 'warning' | 'danger'
export type EstadoIncidente = 'abierto' | 'en_revision' | 'cerrado'
export type RolUsuario = 'admin' | 'supervisor' | 'operador'

// ─── KPIs del Dashboard ────────────────────────────────────
export interface KPIs {
  internos_monitoreados: number
  alertas_activas: number
  incidentes_hoy: number
  penales_monitoreados: number
  llamadas_interceptadas_hoy: number
  dispositivos_bloqueados: number
  variacion_alertas: number    // % vs ayer
  variacion_incidentes: number // % vs ayer
}

export const kpis: KPIs = {
  internos_monitoreados: 1847,
  alertas_activas: 23,
  incidentes_hoy: 7,
  penales_monitoreados: 6,
  llamadas_interceptadas_hoy: 342,
  dispositivos_bloqueados: 118,
  variacion_alertas: -12,      // 12% menos que ayer
  variacion_incidentes: +3,    // 3% más que ayer
}

// ─── Penales ────────────────────────────────────────────────
export interface Penal {
  id: string
  nombre: string
  region: string
  capacidad: number
  ocupacion: number
  internos_monitoreados: number
  nivel_riesgo: NivelRiesgo
  coordenadas: { lat: number; lng: number }
  activo: boolean
}

export const penales: Penal[] = [
  {
    id: 'cdp-santiago-sur',
    nombre: 'CDP Santiago Sur',
    region: 'Metropolitana',
    capacidad: 2920,
    ocupacion: 3410,
    internos_monitoreados: 612,
    nivel_riesgo: 'critico',
    coordenadas: { lat: -33.4569, lng: -70.6483 },
    activo: true,
  },
  {
    id: 'ccp-colina-i',
    nombre: 'CCP Colina I',
    region: 'Metropolitana',
    capacidad: 1800,
    ocupacion: 1654,
    internos_monitoreados: 298,
    nivel_riesgo: 'alto',
    coordenadas: { lat: -33.1986, lng: -70.6625 },
    activo: true,
  },
  {
    id: 'ccp-colina-ii',
    nombre: 'CCP Colina II',
    region: 'Metropolitana',
    capacidad: 1440,
    ocupacion: 1389,
    internos_monitoreados: 254,
    nivel_riesgo: 'medio',
    coordenadas: { lat: -33.2012, lng: -70.6598 },
    activo: true,
  },
  {
    id: 'cdp-valparaiso',
    nombre: 'CDP Valparaíso',
    region: 'Valparaíso',
    capacidad: 1100,
    ocupacion: 987,
    internos_monitoreados: 178,
    nivel_riesgo: 'medio',
    coordenadas: { lat: -33.0472, lng: -71.6127 },
    activo: true,
  },
  {
    id: 'ccp-concepcion',
    nombre: 'CCP Concepción',
    region: 'Biobío',
    capacidad: 960,
    ocupacion: 843,
    internos_monitoreados: 156,
    nivel_riesgo: 'bajo',
    coordenadas: { lat: -36.8201, lng: -73.0444 },
    activo: true,
  },
  {
    id: 'cdp-temuco',
    nombre: 'CDP Temuco',
    region: 'La Araucanía',
    capacidad: 780,
    ocupacion: 712,
    internos_monitoreados: 349,
    nivel_riesgo: 'alto',
    coordenadas: { lat: -38.7359, lng: -72.5904 },
    activo: true,
  },
]

// ─── Alertas Recientes ──────────────────────────────────────
export interface Alerta {
  id: string
  timestamp: string
  tipo: string
  penal_id: string
  penal_nombre: string
  interno_rut: string
  interno_nombre: string
  severidad: SeveridadAlerta
  descripcion: string
  atendida: boolean
}

export const alertas_recientes: Alerta[] = [
  {
    id: 'alr-001',
    timestamp: '2026-03-25T08:42:00Z',
    tipo: 'Número bloqueado',
    penal_id: 'cdp-santiago-sur',
    penal_nombre: 'CDP Santiago Sur',
    interno_rut: '15.234.567-8',
    interno_nombre: 'Rodrigo Fuentes Mora',
    severidad: 'danger',
    descripcion: 'Intento de llamada a número en lista negra (banda Los Zorros)',
    atendida: false,
  },
  {
    id: 'alr-002',
    timestamp: '2026-03-25T07:58:00Z',
    tipo: 'Frecuencia anómala',
    penal_id: 'cdp-temuco',
    penal_nombre: 'CDP Temuco',
    interno_rut: '18.901.234-5',
    interno_nombre: 'Manuel Araya Pinto',
    severidad: 'danger',
    descripcion: '47 llamadas en 2 horas a distintos números prepago',
    atendida: false,
  },
  {
    id: 'alr-003',
    timestamp: '2026-03-25T07:31:00Z',
    tipo: 'Dispositivo IMEI duplicado',
    penal_id: 'ccp-colina-i',
    penal_nombre: 'CCP Colina I',
    interno_rut: '12.876.543-2',
    interno_nombre: 'Jorge Salinas Vega',
    severidad: 'warning',
    descripcion: 'IMEI clonado detectado en celda 4-B',
    atendida: true,
  },
  {
    id: 'alr-004',
    timestamp: '2026-03-25T06:15:00Z',
    tipo: 'Hora no permitida',
    penal_id: 'cdp-valparaiso',
    penal_nombre: 'CDP Valparaíso',
    interno_rut: '17.654.321-0',
    interno_nombre: 'Andrés Campos Ríos',
    severidad: 'warning',
    descripcion: 'Llamada realizada fuera del horario autorizado (05:58 hrs)',
    atendida: true,
  },
  {
    id: 'alr-005',
    timestamp: '2026-03-25T05:47:00Z',
    tipo: 'Palabra clave detectada',
    penal_id: 'ccp-colina-ii',
    penal_nombre: 'CCP Colina II',
    interno_rut: '14.321.987-6',
    interno_nombre: 'Luis Herrera Tapia',
    severidad: 'info',
    descripcion: 'Detección de palabras clave: "cargamento", "frontera"',
    atendida: true,
  },
]

// ─── Incidentes ─────────────────────────────────────────────
export interface Incidente {
  id: string
  fecha: string
  tipo: string
  penal_id: string
  penal_nombre: string
  descripcion: string
  estado: EstadoIncidente
  asignado_a: string
  prioridad: 'alta' | 'media' | 'baja'
}

export const incidentes: Incidente[] = [
  {
    id: 'inc-001',
    fecha: '2026-03-25T08:00:00Z',
    tipo: 'Coordinación externa sospechosa',
    penal_id: 'cdp-santiago-sur',
    penal_nombre: 'CDP Santiago Sur',
    descripcion: 'Red de 3 internos coordinando con contactos externos mediante números prepago rotatorios.',
    estado: 'abierto',
    asignado_a: 'Inspector Carlos Mendoza',
    prioridad: 'alta',
  },
  {
    id: 'inc-002',
    fecha: '2026-03-24T14:30:00Z',
    tipo: 'Ingreso de dispositivo no autorizado',
    penal_id: 'cdp-temuco',
    penal_nombre: 'CDP Temuco',
    descripcion: 'Celular encontrado en requisa de celda 7-A. IMEI registrado bajo investigación judicial.',
    estado: 'en_revision',
    asignado_a: 'Analista Sofía Reyes',
    prioridad: 'alta',
  },
  {
    id: 'inc-003',
    fecha: '2026-03-23T10:00:00Z',
    tipo: 'Uso de app VoIP no autorizada',
    penal_id: 'ccp-colina-i',
    penal_nombre: 'CCP Colina I',
    descripcion: 'Tráfico de datos a servidores de aplicación VoIP detectado en horario de silencio.',
    estado: 'cerrado',
    asignado_a: 'Inspector Carlos Mendoza',
    prioridad: 'media',
  },
]

// ─── Internos ───────────────────────────────────────────────
export interface Interno {
  rut: string
  nombre: string
  penal_id: string
  penal_nombre: string
  nivel_riesgo: NivelRiesgo
  delito: string
  fecha_ingreso: string
  numeros_autorizados: string[]
  alertas_acumuladas: number
}

export const internos: Interno[] = [
  {
    rut: '15.234.567-8',
    nombre: 'Rodrigo Fuentes Mora',
    penal_id: 'cdp-santiago-sur',
    penal_nombre: 'CDP Santiago Sur',
    nivel_riesgo: 'critico',
    delito: 'Tráfico de drogas (Art. 16)',
    fecha_ingreso: '2023-08-12',
    numeros_autorizados: ['+56912345678', '+56987654321'],
    alertas_acumuladas: 14,
  },
  {
    rut: '18.901.234-5',
    nombre: 'Manuel Araya Pinto',
    penal_id: 'cdp-temuco',
    penal_nombre: 'CDP Temuco',
    nivel_riesgo: 'alto',
    delito: 'Robo con violencia (Art. 436)',
    fecha_ingreso: '2024-01-30',
    numeros_autorizados: ['+56955566677'],
    alertas_acumuladas: 8,
  },
  {
    rut: '12.876.543-2',
    nombre: 'Jorge Salinas Vega',
    penal_id: 'ccp-colina-i',
    penal_nombre: 'CCP Colina I',
    nivel_riesgo: 'medio',
    delito: 'Estafa (Art. 468)',
    fecha_ingreso: '2022-11-05',
    numeros_autorizados: ['+56933344455', '+56911122233'],
    alertas_acumuladas: 3,
  },
]

// ─── Usuario Mock ───────────────────────────────────────────
export interface UsuarioMock {
  rut: string
  nombre: string
  rol: RolUsuario
  penal_asignado: string | null
  region: string
  avatar_iniciales: string
}

export const usuario_mock: UsuarioMock = {
  rut: '12.345.678-9',
  nombre: 'Carlos Mendoza',
  rol: 'supervisor',
  penal_asignado: null,        // null = acceso a todos los penales
  region: 'Metropolitana',
  avatar_iniciales: 'CM',
}

// ─── Llamadas (últimas 24 hrs por penal) ───────────────────
export interface LlamadasPorPenal {
  penal_id: string
  penal_nombre: string
  total: number
  bloqueadas: number
  sospechosas: number
  normales: number
}

export const llamadas_por_penal: LlamadasPorPenal[] = [
  { penal_id: 'cdp-santiago-sur', penal_nombre: 'CDP Santiago Sur', total: 128, bloqueadas: 14, sospechosas: 23, normales: 91 },
  { penal_id: 'ccp-colina-i',     penal_nombre: 'CCP Colina I',     total: 67,  bloqueadas: 5,  sospechosas: 8,  normales: 54 },
  { penal_id: 'ccp-colina-ii',    penal_nombre: 'CCP Colina II',    total: 54,  bloqueadas: 3,  sospechosas: 6,  normales: 45 },
  { penal_id: 'cdp-valparaiso',   penal_nombre: 'CDP Valparaíso',   total: 43,  bloqueadas: 2,  sospechosas: 4,  normales: 37 },
  { penal_id: 'ccp-concepcion',   penal_nombre: 'CCP Concepción',   total: 31,  bloqueadas: 1,  sospechosas: 2,  normales: 28 },
  { penal_id: 'cdp-temuco',       penal_nombre: 'CDP Temuco',       total: 19,  bloqueadas: 6,  sospechosas: 7,  normales: 6  },
]

// ─── Exports para useAppStore ────────────────────────────────
// Valores iniciales del store sincronizados con mock data

export const MOCK_USER = {
  name: 'Carlos Ibáñez M.',
  initials: 'CI',
  role: 'NOC Operador',
} as const

export const ALERT_COUNT = 7
