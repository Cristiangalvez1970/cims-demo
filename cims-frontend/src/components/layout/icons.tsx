import type { ReactNode } from 'react'

interface IconProps {
  className?: string
}

// Todos los iconos: 16×16, stroke="currentColor", strokeWidth=1.5, fill="none"
const ICON_PATHS: Record<string, ReactNode> = {
  grid: (
    <>
      <rect x="2" y="2" width="5" height="5" rx="0.5" />
      <rect x="9" y="2" width="5" height="5" rx="0.5" />
      <rect x="2" y="9" width="5" height="5" rx="0.5" />
      <rect x="9" y="9" width="5" height="5" rx="0.5" />
    </>
  ),
  bell: (
    <>
      <path d="M8 2a4.5 4.5 0 0 0-4.5 4.5v2.75L2 11.5h12l-1.5-2.25V6.5A4.5 4.5 0 0 0 8 2z" />
      <path d="M6.5 11.5a1.5 1.5 0 0 0 3 0" />
    </>
  ),
  smartphone: (
    <>
      <rect x="4" y="1" width="8" height="14" rx="1.5" />
      <circle cx="8" cy="12" r="0.75" fill="currentColor" stroke="none" />
      <line x1="6" y1="3.5" x2="10" y2="3.5" strokeLinecap="round" />
    </>
  ),
  building: (
    <>
      <rect x="2" y="3" width="12" height="11" rx="0.5" />
      <path d="M2 6h12" />
      <rect x="5" y="9" width="2" height="5" />
      <rect x="9" y="9" width="2" height="5" />
      <path d="M5 3V1.5M8 3V1.5M11 3V1.5" strokeLinecap="round" />
    </>
  ),
  eye: (
    <>
      <path d="M1.5 8s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5S1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  network: (
    <>
      <circle cx="8" cy="8" r="1.5" />
      <circle cx="2.5" cy="3.5" r="1.5" />
      <circle cx="13.5" cy="3.5" r="1.5" />
      <circle cx="2.5" cy="12.5" r="1.5" />
      <circle cx="13.5" cy="12.5" r="1.5" />
      <line x1="3.56" y1="4.56" x2="6.94" y2="7.06" />
      <line x1="12.44" y1="4.56" x2="9.06" y2="7.06" />
      <line x1="3.56" y1="11.44" x2="6.94" y2="8.94" />
      <line x1="12.44" y1="11.44" x2="9.06" y2="8.94" />
    </>
  ),
  shield: (
    <>
      <path d="M8 1.5L2 4v4c0 3.31 2.69 6 6 6s6-2.69 6-6V4L8 1.5z" />
      <path d="M5.5 8l1.5 1.5 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'file-text': (
    <>
      <path d="M4 1.5h5.5L12.5 5V14.5H4V1.5z" />
      <path d="M9.5 1.5V5H12.5" />
      <line x1="5.5" y1="7.5" x2="10.5" y2="7.5" strokeLinecap="round" />
      <line x1="5.5" y1="10" x2="10.5" y2="10" strokeLinecap="round" />
      <line x1="5.5" y1="12.5" x2="8" y2="12.5" strokeLinecap="round" />
    </>
  ),
  'chevron-right': (
    <polyline points="5.5 3 10.5 8 5.5 13" strokeLinecap="round" strokeLinejoin="round" />
  ),
  logout: (
    <>
      <path d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" strokeLinecap="round" />
      <polyline points="11 11 14 8 11 5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="6" y1="8" x2="14" y2="8" strokeLinecap="round" />
    </>
  ),
}

export function NavIcon({ name, className }: { name: string } & IconProps) {
  const paths = ICON_PATHS[name]
  if (!paths) return null

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths}
    </svg>
  )
}
