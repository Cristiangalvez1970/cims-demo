import type { LogEntry } from '@/lib/api'

interface LogLineProps {
  entry: LogEntry
}

const whoColor: Record<LogEntry['whoType'], string> = {
  ia:     'text-purple-600',
  user:   'text-green-600',
  system: 'text-gray-400',
  api:    'text-blue-400',
}

export function LogLine({ entry }: LogLineProps) {
  return (
    <div className="flex gap-2 items-baseline border-b border-black/5 py-1">
      <span className="text-[10.5px] font-mono text-blue-600 w-[65px] flex-shrink-0">
        {entry.timestamp}
      </span>
      <span className="text-[10.5px] font-mono text-gray-800 w-[160px] flex-shrink-0">
        {entry.action}
      </span>
      <span className="text-[10.5px] font-mono text-gray-500 flex-1 truncate">
        {entry.detail}
      </span>
      <span className={`text-[10.5px] font-mono flex-shrink-0 ${whoColor[entry.whoType]}`}>
        {entry.who}
      </span>
    </div>
  )
}
