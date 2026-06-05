import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  AlertTriangle,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

interface NavItem {
  to: string
  icon: React.ElementType
  label: string
  badge?: number
}

const navItems: NavItem[] = [
  { to: '/', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/projets', icon: FolderKanban, label: 'Projets' },
  { to: '/simulation', icon: BarChart3, label: 'Simulation' },
  { to: '/analyse', icon: BarChart3, label: 'Analyse & Prévisions' },
  { to: '/risques', icon: AlertTriangle, label: 'Risques & Alertes', badge: 3 },
  { to: '/administration', icon: Settings, label: 'Administration' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation()

  return (
    <aside
      className={`relative flex flex-col bg-white border-r border-[var(--gray-200)] transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--gray-200)]">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="My Decidpro" className="w-8 h-8" />
            <div>
              <h1 className="text-sm font-bold text-[var(--text-primary)] tracking-tight">My</h1>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Decidpro</p>
            </div>
          </div>
        )}
        {collapsed && (
          <img src="/logo.svg" alt="My Decidpro" className="w-8 h-8 mx-auto" />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {!collapsed && (
          <p className="px-3 mb-2 text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            Menu principal
          </p>
        )}
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to))
            const Icon = item.icon

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-[var(--primary-50)] text-[var(--primary-600)]' 
                    : 'text-[var(--text-secondary)] hover:bg-[var(--gray-100)] hover:text-[var(--text-primary)]'
                  }
                `}
              >
                <Icon className={`w-5 h-5 flex-shrink-0`} />
                {!collapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                {!collapsed && item.badge && (
                  <span className="ml-auto bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                {collapsed && item.badge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--gray-200)]">
        {!collapsed && (
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-[var(--text-muted)]">Système décisionnel</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--gray-100)] hover:text-[var(--text-primary)] transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!collapsed && <span className="text-xs">Réduire</span>}
        </button>
      </div>
    </aside>
  )
}
