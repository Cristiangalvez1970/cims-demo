import type { PermisoModulo } from '@/lib/api'

interface PermisoMatrixProps {
  permisos: PermisoModulo[]
}

const rolHeaders = [
  { key: 'noc',    label: 'NOC',    cls: 'bg-blue-50 text-blue-800' },
  { key: 'fiscal', label: 'Fiscal', cls: 'bg-green-50 text-green-800' },
  { key: 'gen',    label: 'GEN',    cls: 'bg-amber-50 text-amber-800' },
  { key: 'pj',     label: 'PJ',     cls: 'bg-purple-50 text-purple-800' },
  { key: 'pdi',    label: 'PDI',    cls: 'bg-pink-50 text-pink-800' },
  { key: 'admin',  label: 'Admin',  cls: 'bg-red-50 text-red-800' },
] as const

function Cell({ val }: { val: 0 | 1 | 2 }) {
  if (val === 1) return (
    <div className="w-[18px] h-[18px] rounded bg-green-100 text-green-800 text-[10px] font-bold flex items-center justify-center mx-auto">✓</div>
  )
  if (val === 2) return (
    <div className="w-[18px] h-[18px] rounded bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center justify-center mx-auto">◐</div>
  )
  return (
    <div className="w-[18px] h-[18px] rounded bg-gray-100 text-gray-300 text-[10px] font-bold flex items-center justify-center mx-auto">—</div>
  )
}

export function PermisoMatrix({ permisos }: PermisoMatrixProps) {
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr>
          <th className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide bg-gray-50 px-3 py-2 border-b border-black/[0.08]">
            Módulo
          </th>
          {rolHeaders.map((r) => (
            <th
              key={r.key}
              className={`text-[10px] font-semibold uppercase tracking-wide px-3 py-2 border-b border-black/[0.08] text-center ${r.cls}`}
            >
              {r.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {permisos.map((p) => (
          <tr key={p.modulo} className="hover:bg-blue-50/20">
            <td className="px-3 py-[7px] border-b border-black/[0.06]">
              <div className="text-[11.5px] font-medium text-gray-800">{p.modulo}</div>
              <div className="text-[10px] text-gray-400">{p.descripcion}</div>
            </td>
            {rolHeaders.map((r) => (
              <td key={r.key} className="px-3 py-[7px] border-b border-black/[0.06] text-center">
                <Cell val={p[r.key] as 0 | 1 | 2} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
