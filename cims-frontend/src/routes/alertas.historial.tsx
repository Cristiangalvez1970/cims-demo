import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'

export const Route = createFileRoute('/alertas/historial')({
  component: AlertasHistorialPage,
})

export default function AlertasHistorialPage() {
  useEffect(() => {
    useAppStore.getState().setPage('alertas-hist', 'Operaciones', 'Historial')
  }, [])

  return (
    <div className="p-5">
      <div className="text-sm text-gray-500 mb-1">Módulo</div>
      <h1 className="text-xl font-medium text-gray-900">Historial</h1>
      <p className="text-sm text-gray-400 mt-2">Contenido en fase 2</p>
    </div>
  )
}
