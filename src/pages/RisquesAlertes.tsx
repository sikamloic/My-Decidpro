import { AlertTriangle, Shield, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, priorityProjects, aiRecommendations } from '../data/zenData'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

export default function RisquesAlertes() {
  // Projets à risque pour statistiques
  const riskRecommendations = aiRecommendations.filter(r => r.priority === 'critical' || r.priority === 'high')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Risques & Alertes</h2>
        <p className="text-sm text-[var(--text-muted)]">Détection des risques et suivi des anomalies</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="kpi-card-modern border-l-4 border-red-500">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span className="text-xs text-[var(--text-muted)]">Risques critiques</span>
          </div>
          <p className="text-2xl font-bold text-red-600">{projects.filter(p => p.riskLevel === 'critical').length}</p>
        </div>
        <div className="kpi-card-modern border-l-4 border-amber-500">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-[var(--text-muted)]">Risques élevés</span>
          </div>
          <p className="text-2xl font-bold text-amber-600">{projects.filter(p => p.riskLevel === 'high').length}</p>
        </div>
        <div className="kpi-card-modern border-l-4 border-[var(--primary-500)]">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-[var(--primary-500)]" />
            <span className="text-xs text-[var(--text-muted)]">Projets sous contrôle</span>
          </div>
          <p className="text-2xl font-bold text-[var(--text-primary)]">
            {projects.filter(p => p.riskLevel === 'low').length}
          </p>
        </div>
        <div className="kpi-card-modern border-l-4 border-green-500">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-xs text-[var(--text-muted)]">Projets terminés</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{projects.filter(p => p.status === 'termine').length}</p>
        </div>
      </div>

      {/* Priority Projects at Risk */}
      <div className="card-modern p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Projets prioritaires à risque
          </h2>
        </div>

        <div className="space-y-4">
          {priorityProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projets/${project.id}`}
              className="flex items-center gap-4 p-4 bg-red-50 rounded-xl border border-red-100 hover:border-red-300 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-[var(--text-primary)]">{project.name}</h3>
                  <span className="badge-modern badge-red">{project.delayProbability}% risque</span>
                </div>
                <p className="text-sm text-[var(--text-muted)]">{project.client}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs text-[var(--text-muted)]">
                    Progression: {project.progress}%
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Budget: {formatCFA(project.spent)} / {formatCFA(project.budget)}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-red-400" />
            </Link>
          ))}
        </div>
      </div>

      {/* All Projects Risk Matrix */}
      <div className="card-modern p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Matrice des risques</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--gray-200)]">
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Projet</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Client</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Progression</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Risque</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Probabilité retard</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Action</th>
              </tr>
            </thead>
            <tbody>
              {projects
                .filter(p => p.status === 'en_cours')
                .sort((a, b) => b.delayProbability - a.delayProbability)
                .map((project) => (
                <tr key={project.id} className="border-b border-[var(--gray-100)]">
                  <td className="py-3 px-4">
                    <p className="font-medium text-[var(--text-primary)]">{project.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{project.code}</p>
                  </td>
                  <td className="py-3 px-4 text-sm text-[var(--text-secondary)]">{project.client}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-[var(--gray-200)] rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            project.progress >= 70 ? 'bg-green-500' :
                            project.progress >= 40 ? 'bg-[var(--primary-500)]' : 'bg-amber-500'
                          }`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-[var(--text-secondary)]">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge-modern ${
                      project.riskLevel === 'critical' ? 'badge-red' :
                      project.riskLevel === 'high' ? 'badge-amber' :
                      project.riskLevel === 'medium' ? 'badge-blue' : 'badge-green'
                    }`}>
                      {project.riskLevel === 'critical' ? 'Critique' :
                       project.riskLevel === 'high' ? 'Élevé' :
                       project.riskLevel === 'medium' ? 'Moyen' : 'Faible'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${
                      project.delayProbability > 70 ? 'text-red-600' :
                      project.delayProbability > 50 ? 'text-amber-600' : 'text-green-600'
                    }`}>
                      {project.delayProbability}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Link
                      to={`/projets/${project.id}`}
                      className="btn-ghost text-sm"
                    >
                      Voir détails
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Recommendations */}
      <div className="card-modern p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-[var(--primary-500)]" />
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Recommandations d'atténuation
          </h2>
        </div>
        <div className="space-y-3">
          {riskRecommendations.map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-xl border transition-all hover:border-[var(--primary-300)]"
              style={{
                borderColor: rec.priority === 'critical' ? 'var(--danger-200)' : 'var(--gray-200)',
                backgroundColor: rec.priority === 'critical' ? 'var(--danger-50)' : 'white'
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-[var(--text-primary)]">{rec.title}</h3>
                    <span className={`badge-modern ${
                      rec.priority === 'critical' ? 'badge-red' :
                      rec.priority === 'high' ? 'badge-amber' : 'badge-blue'
                    }`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{rec.description}</p>
                  <p className="text-sm text-green-600 mt-1">{rec.estimatedBenefit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
