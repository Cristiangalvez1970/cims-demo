import type { ContactoExterno } from '@/lib/api'

interface ContactoRowProps {
  contacto: ContactoExterno
}

const riesgoCls: Record<ContactoExterno['riesgo'], string> = {
  alto:  'bg-red-100 text-red-800',
  medio: 'bg-amber-100 text-amber-800',
  bajo:  'bg-gray-100 text-gray-600',
}

export function ContactoRow({ contacto }: ContactoRowProps) {
  return (
    <div
      className="flex items-center gap-2 py-[6px] border-b border-black/[0.04] last:border-0"
      title={contacto.internos.join(', ')}
    >
      <code className="text-[11px] text-gray-500 flex-1 font-mono">{contacto.numero}</code>
      <span className="text-[11px] text-gray-700 flex-[1.5]">
        <strong>{contacto.internosCount}</strong> internos
      </span>
      <span className={`text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${riesgoCls[contacto.riesgo]}`}>
        {contacto.riesgo}
      </span>
    </div>
  )
}
