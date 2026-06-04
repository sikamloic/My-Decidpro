import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Target, Calendar, Users, TrendingUp, Filter, AlertTriangle, ChevronRight } from 'lucide-react'
import { projects, departments } from '../data/zenData'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

export default function Projets() {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'at-risk'>('all')
  
  const activeProjects = projects.filter(p => p.status === 'en_cours')
  const completedProjects = projects.filter(p => p.status === 'termine')
  // Projets à risque pour statistiques
  
  const filteredProjects = projects.filter(p => {
    if (filter === 'active') return p.status === 'en_cours'
    if (filter === 'completed') return p.status === 'termine'
    if (filter === 'at-risk') return p.riskLevel === 'high' || p.riskLevel === 'critical'
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Projets</h2>
          <p className="text-sm text-[var(--text-muted)]">Suivi détaillé de tous les projets ZEN AFRICA</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="kpi-card-modern">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-[var(--primary-500)]" />
            <span className="text-xs text-[var(--text-muted)]">Projets actifs</span>
          </div>
          <p className="text-2xl font-bold text-[var(--text-primary)]">{activeProjects.length}</p>
        </div>
        <div className="kpi-card-modern">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-green-500" />
            <span className="text-xs text-[var(--text-muted)]">Terminés</span>
          </div>
          <p className="text-2xl font-bold text-[var(--text-primary)]">{completedProjects.length}</p>
        </div>
        <div className="kpi-card-modern">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-[var(--text-secondary)]" />
            <span className="text-xs text-[var(--text-muted)]">Total projets</span>
          </div>
          <p className="text-2xl font-bold text-[var(--text-primary)]">{projects.length}</p>
        </div>
        <div className="kpi-card-modern">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-[var(--text-muted)]">Progression moyenne</span>
          </div>
          <p className="text-2xl font-bold text-[var(--text-primary)]">
            {Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)}%
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-[var(--text-muted)]" />
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'Tous' },
            { key: 'active', label: 'Actifs' },
            { key: 'completed', label: 'Terminés' },
            { key: 'at-risk', label: 'À risque' }
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-[var(--primary-500)] text-white'
                  : 'bg-[var(--gray-100)] text-[var(--text-secondary)] hover:bg-[var(--gray-200)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/projets/${project.id}`}
            className="card-modern p-5 hover:border-[var(--primary-300)] transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-[var(--text-muted)] font-mono">{project.code}</p>
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mt-1">{project.name}</h3>
              </div>
              <span className={`badge-modern ${
                project.status === 'en_cours' ? 'badge-blue' :
                project.status === 'termine' ? 'badge-green' : 'badge-amber'
              }`}>
                {project.status === 'en_cours' ? 'En cours' : project.status === 'termine' ? 'Terminé' : 'En attente'}
              </span>
            </div>
            
            <p className="text-xs text-[var(--text-muted)] mb-3">{project.client}</p>
            
            {/* Departments */}
            <div className="flex items-center gap-2 mb-4">
              {project.departments.map(deptId => {
                const dept = departments.find(d => d.id === deptId)
                return dept ? (
                  <span 
                    key={deptId}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ backgroundColor: dept.color }}
                    title={dept.name}
                  >
                    {dept.shortName}
                  </span>
                ) : null
              })}
            </div>

            {/* Budget */}
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--text-muted)]">Budget</span>
                <span className="text-[var(--text-primary)]">{formatCFA(project.spent)} / {formatCFA(project.budget)}</span>
              </div>
              <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-[var(--primary-500)]"
                  style={{ width: `${Math.round((project.spent / project.budget) * 100)}%` }}
                />
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--text-muted)]">Progression</span>
                <span className="text-[var(--text-primary)]">{project.progress}%</span>
              </div>
              <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    project.progress >= 70 ? 'bg-green-500' :
                    project.progress >= 40 ? 'bg-[var(--primary-500)]' : 'bg-amber-500'
                  }`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Risk Warning */}
            {(project.riskLevel === 'high' || project.riskLevel === 'critical') && (
              <div className="mt-4 p-2 bg-red-50 rounded-lg border border-red-100 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-xs text-red-600">{project.delayProbability}% risque de retard</span>
              </div>
            )}

            {/* View Detail Link */}
            <div className="mt-4 pt-4 border-t border-[var(--gray-200)] flex items-center justify-between">
              <span className="text-xs text-[var(--text-muted)]">Voir détails</span>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
