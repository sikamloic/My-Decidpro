import { Bell, Search, Zap, Clock, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { aiRecommendations, projects } from '../../data/zenData'

interface HeaderProps {
  title: string
  subtitle: string
}

export default function Header({ title, subtitle }: HeaderProps) {
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const unreadCount = aiRecommendations.filter(r => r.priority === 'critical' || r.priority === 'high').length
  const activeProjects = projects.filter(p => p.status === 'en_cours').length

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <header className="h-16 bg-white border-b border-[var(--gray-200)] flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left: Title & Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
          <span className="font-bold text-[var(--text-primary)]">My DecidPro</span>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">{title}</span>
        </div>
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">{subtitle}</h1>
      </div>

      {/* Center: Real-time metrics */}
      <div className="hidden lg:flex items-center gap-6">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-[var(--text-muted)]">Système décisionnel</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Zap className="w-3 h-3 text-amber-500" />
          <span>{activeProjects} projets actifs</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Clock className="w-3 h-3" />
          <span>{new Date().toLocaleTimeString('fr-FR')}</span>
        </div>
      </div>

      {/* Right: Search, Notifications, Profile */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-[var(--gray-100)] rounded-lg px-3 py-1.5">
          <Search className="w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none w-48"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--gray-100)] rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-[var(--gray-200)] z-50 overflow-hidden">
                <div className="p-4 border-b border-[var(--gray-200)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[var(--text-primary)]">Notifications</h3>
                    <span className="text-xs text-[var(--text-muted)]">{unreadCount} alertes</span>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {aiRecommendations.slice(0, 5).map((rec) => (
                    <div
                      key={rec.id}
                      className="p-4 border-b border-[var(--gray-100)] hover:bg-[var(--gray-50)] transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`
                          w-2 h-2 rounded-full mt-1.5 flex-shrink-0
                          ${rec.priority === 'critical' ? 'bg-red-500' : ''}
                          ${rec.priority === 'high' ? 'bg-amber-500' : ''}
                          ${rec.priority === 'medium' ? 'bg-blue-500' : ''}
                        `} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[var(--text-primary)]">{rec.title}</p>
                          <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{rec.description}</p>
                          <p className="text-xs text-green-600 mt-1">{rec.estimatedBenefit}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-[var(--gray-200)]">
                  <button className="w-full text-center text-xs text-[var(--primary-500)] hover:text-[var(--primary-600)] transition-colors">
                    Voir toutes les notifications
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors text-[var(--text-muted)] hover:text-[var(--text-primary)]" title="Déconnexion">
            <LogOut className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-[var(--gray-100)] transition-colors">
            <div className="w-8 h-8 rounded-full bg-[var(--primary-500)] flex items-center justify-center text-white font-semibold text-sm">
              MG
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-[var(--text-primary)]">Maelys GWEND</p>
              <p className="text-xs text-[var(--text-muted)]">Administrateur</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
