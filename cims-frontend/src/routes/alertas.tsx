import { createFileRoute, Outlet } from '@tanstack/react-router'

// Layout para el grupo /alertas — renderiza solo <Outlet />
// El contenido del índice está en alertas.index.tsx
export const Route = createFileRoute('/alertas')({
  component: () => <Outlet />,
})
