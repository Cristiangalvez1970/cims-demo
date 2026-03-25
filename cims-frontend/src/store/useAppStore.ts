import { create } from 'zustand'
import { NAV_ITEMS } from '@/config/navigation'

interface AppState {
  sidebarOpen: boolean
  openGroups: string[]
  currentPageId: string
  currentSection: string
  currentTitle: string
  alertCount: number
  user: { name: string; initials: string; role: string }
}

interface AppActions {
  toggleSidebar: () => void
  toggleGroup: (id: string) => void
  setPage: (id: string, section: string, title: string) => void
  setAlertCount: (n: number) => void
}

export const useAppStore = create<AppState & AppActions>((set) => ({
  // ─── Estado inicial ─────────────────────────────────────
  sidebarOpen: true,
  openGroups: ['alertas'],
  currentPageId: 'dashboard',
  currentSection: 'Inicio',
  currentTitle: 'Dashboard general',
  alertCount: 7,
  user: { name: 'Carlos Ibáñez M.', initials: 'CI', role: 'NOC Operador' },

  // ─── Acciones ───────────────────────────────────────────
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  toggleGroup: (id) =>
    set((s) => ({
      openGroups: s.openGroups.includes(id)
        ? s.openGroups.filter((g) => g !== id)
        : [...s.openGroups, id],
    })),

  setPage: (id, section, title) =>
    set((s) => {
      // Abrir el grupo padre si la página es un hijo
      const parent = NAV_ITEMS.find((item) =>
        item.children?.some((child) => child.id === id),
      )
      const newOpenGroups =
        parent && !s.openGroups.includes(parent.id)
          ? [...s.openGroups, parent.id]
          : s.openGroups

      return {
        currentPageId: id,
        currentSection: section,
        currentTitle: title,
        openGroups: newOpenGroups,
      }
    }),

  setAlertCount: (n) => set({ alertCount: n }),
}))
