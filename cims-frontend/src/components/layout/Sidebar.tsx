import { Link } from '@tanstack/react-router'
import { useAppStore } from '@/store/useAppStore'
import { NAV_ITEMS, NAV_SECTIONS, type NavItem, type NavChild } from '@/config/navigation'
import { NavIcon } from './icons'

// ─── Helpers ────────────────────────────────────────────────

const itemBase =
  'flex items-center gap-3 px-3 py-[7px] rounded-md text-[13px] cursor-pointer select-none transition-colors'
const itemRest = 'text-white/70 hover:text-white hover:bg-white/[0.08]'

// ─── Badge rojo ─────────────────────────────────────────────
function Badge({ count }: { count: number }) {
  return (
    <span
      className="sb-badge ml-auto text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1 flex-shrink-0"
      style={{ background: 'var(--danger)', color: '#fff' }}
    >
      {count}
    </span>
  )
}

// ─── Cabecera ────────────────────────────────────────────────
function SidebarHead({ collapsed }: { collapsed: boolean }) {
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  return (
    <div className="flex items-center h-[52px] px-3 border-b border-white/10 flex-shrink-0 gap-2">
      <div
        className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0 font-bold text-xs"
        style={{ background: 'var(--gold)', color: 'var(--navy)' }}
      >
        C
      </div>
      <span className="sb-label font-semibold text-white text-[13px] tracking-wide flex-1">CIMS</span>
      <button
        onClick={toggleSidebar}
        className="w-7 h-7 flex items-center justify-center rounded text-white/50 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
        title={collapsed ? 'Expandir' : 'Colapsar'}
      >
        <svg
          width="14" height="14" viewBox="0 0 16 16"
          fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.22s ease' }}
        >
          <polyline points="10 3 5 8 10 13" />
        </svg>
      </button>
    </div>
  )
}

// ─── Ítem directo (hoja) ────────────────────────────────────
function LeafItem({ item }: { item: NavItem }) {
  const currentPageId = useAppStore((s) => s.currentPageId)
  const setPage = useAppStore((s) => s.setPage)
  const isActive = currentPageId === item.id
  return (
    <Link
      to={(item.path ?? '/') as '/'}
      className={`${itemBase} ${isActive ? 'nav-item-active' : itemRest}`}
      onClick={() => setPage(item.id, item.section, item.label)}
    >
      <NavIcon name={item.icon} className="flex-shrink-0" />
      <span className="sb-label flex-1">{item.label}</span>
      {item.badge != null && <Badge count={item.badge} />}
    </Link>
  )
}

// ─── Ítem hijo dentro de un grupo ───────────────────────────
function ChildItem({ child, section }: { child: NavChild; section: string }) {
  const currentPageId = useAppStore((s) => s.currentPageId)
  const setPage = useAppStore((s) => s.setPage)
  const isActive = currentPageId === child.id
  return (
    <Link
      to={child.path as '/'}
      className={[
        'flex items-center gap-2 pl-9 pr-3 py-[6px] rounded-md text-[13px] cursor-pointer select-none transition-colors',
        isActive ? 'nav-item-active' : 'text-white/55 hover:text-white hover:bg-white/[0.08]',
      ].join(' ')}
      onClick={() => setPage(child.id, section, child.label)}
    >
      <span
        className="w-[5px] h-[5px] rounded-full flex-shrink-0"
        style={{
          background: isActive ? 'var(--gold)' : 'currentColor',
          opacity: isActive ? 1 : 0.45,
        }}
      />
      <span className="sb-label">{child.label}</span>
    </Link>
  )
}

// ─── Grupo colapsable ────────────────────────────────────────
function GroupItem({ item }: { item: NavItem }) {
  const openGroups = useAppStore((s) => s.openGroups)
  const currentPageId = useAppStore((s) => s.currentPageId)
  const toggleGroup = useAppStore((s) => s.toggleGroup)
  const isOpen = openGroups.includes(item.id)
  const hasActiveChild = item.children?.some((c) => c.id === currentPageId) ?? false

  return (
    <div className={hasActiveChild ? 'nav-group-active-trail' : ''}>
      <button
        onClick={() => toggleGroup(item.id)}
        className={`nav-group-header ${itemBase} w-full ${hasActiveChild ? '' : itemRest}`}
      >
        <NavIcon name={item.icon} className="flex-shrink-0" />
        <span className="sb-label flex-1 text-left">{item.label}</span>
        {item.badge != null && <Badge count={item.badge} />}
        <span
          className="flex-shrink-0 text-white/40"
          style={{
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            transition: 'transform 0.22s ease',
            display: 'flex',
          }}
        >
          <NavIcon name="chevron-right" />
        </span>
      </button>

      <div className="nav-children" data-open={String(isOpen)}>
        {item.children?.map((child) => (
          <ChildItem key={child.id} child={child} section={item.section} />
        ))}
      </div>
    </div>
  )
}

// ─── Sección con label ───────────────────────────────────────
function NavSection({ title, items }: { title: string; items: NavItem[] }) {
  const isInicio = title === 'Inicio'
  return (
    <div className="mb-1">
      {isInicio ? (
        <div className="h-2" />
      ) : (
        <div className="sb-section-label px-4 pt-4 pb-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
            {title}
          </span>
        </div>
      )}
      <div className="flex flex-col gap-[2px] px-2">
        {items.map((item) =>
          item.children ? (
            <GroupItem key={item.id} item={item} />
          ) : (
            <LeafItem key={item.id} item={item} />
          ),
        )}
      </div>
    </div>
  )
}

// ─── Pie con usuario ─────────────────────────────────────────
function SidebarFoot() {
  const user = useAppStore((s) => s.user)
  return (
    <div className="flex-shrink-0 border-t border-white/10 p-3">
      <div className="flex items-center gap-3">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
          style={{ background: 'var(--gold)', color: 'var(--navy)' }}
        >
          {user.initials}
        </div>
        <div className="sb-label flex flex-col min-w-0">
          <span className="text-white text-[12px] font-medium truncate">{user.name}</span>
          <span className="text-white/45 text-[10px] truncate">{user.role}</span>
        </div>
      </div>
    </div>
  )
}

// ─── Sidebar principal ───────────────────────────────────────
export function Sidebar() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const collapsed = !sidebarOpen
  const allSections = ['Inicio', ...NAV_SECTIONS]

  return (
    <aside className="sidebar" data-collapsed={String(collapsed)}>
      <SidebarHead collapsed={collapsed} />
      <nav className="sb-nav-scroll flex-1 overflow-y-auto overflow-x-hidden py-1">
        {allSections.map((section) => {
          const items = NAV_ITEMS.filter((i) => i.section === section)
          return <NavSection key={section} title={section} items={items} />
        })}
      </nav>
      <SidebarFoot />
    </aside>
  )
}
