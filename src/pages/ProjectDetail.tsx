import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Users, AlertTriangle, TrendingUp, Target, Lightbulb } from 'lucide-react'
import { projects, departments, aiRecommendations } from '../data/zenData'
import {
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-[var(--text-muted)]">Projet non trouvé</p>
        <Link to="/projets" className="btn-primary mt-4">
          Retour aux projets
        </Link>
      </div>
    )
  }

  const projectRecommendations = aiRecommendations.filter(r => 
    r.relatedProjects?.includes(project.id)
  )

  const kpiData = [
    { subject: 'Engagement', A: project.kpis.engagement, fullMark: 100 },
    { subject: 'Conversion', A: project.kpis.conversion * 5, fullMark: 100 },
    { subject: 'Reach', A: Math.min(project.kpis.reach / 50000, 100), fullMark: 100 },
    { subject: 'Satisfaction', A: project.kpis.satisfaction * 20, fullMark: 100 },
  ]

  // Budget data pour charts si nécessaire

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/projets" className="btn-ghost">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs text-[var(--text-muted)] font-mono">{project.code}</p>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">{project.name}</h1>
        </div>
        <span className={`badge-modern ml-auto ${
          project.status === 'en_cours' ? 'badge-blue' :
          project.status === 'termine' ? 'badge-green' : 'badge-amber'
        }`}>
          {project.status === 'en_cours' ? 'En cours' : project.status === 'termine' ? 'Terminé' : 'En attente'}
        </span>
      </div>

      {/* Main Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card-modern p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-[var(--primary-500)]" />
            <span className="text-xs text-[var(--text-muted)]">Client</span>
          </div>
          <p className="font-medium text-[var(--text-primary)]">{project.client}</p>
        </div>
        <div className="card-modern p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-[var(--primary-500)]" />
            <span className="text-xs text-[var(--text-muted)]">Échéance</span>
          </div>
          <p className="font-medium text-[var(--text-primary)]">
            {new Date(project.endDate).toLocaleDateString('fr-FR')}
          </p>
        </div>
        <div className="card-modern p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[var(--primary-500)]" />
            <span className="text-xs text-[var(--text-muted)]">Progression</span>
          </div>
          <p className="font-medium text-[var(--text-primary)]">{project.progress}%</p>
        </div>
        <div className="card-modern p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className={`w-4 h-4 ${
              project.riskLevel === 'critical' ? 'text-red-500' :
              project.riskLevel === 'high' ? 'text-amber-500' : 'text-green-500'
            }`} />
            <span className="text-xs text-[var(--text-muted)]">Risque</span>
          </div>
          <p className={`font-medium ${
            project.riskLevel === 'critical' ? 'text-red-500' :
            project.riskLevel === 'high' ? 'text-amber-500' : 'text-green-500'
          }`}>
            {project.delayProbability}% retard
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-6">
          {/* Description */}
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Description</h2>
            <p className="text-[var(--text-secondary)]">{project.description}</p>
          </div>

          {/* Budget & Progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-modern p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Budget</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Alloué</span>
                  <span className="font-medium text-[var(--text-primary)]">{formatCFA(project.budget)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Consommé</span>
                  <span className="font-medium text-[var(--text-primary)]">{formatCFA(project.spent)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Restant</span>
                  <span className="font-medium text-green-600">{formatCFA(project.budget - project.spent)}</span>
                </div>
                <div className="w-full bg-[var(--gray-200)] rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-[var(--primary-500)]"
                    style={{ width: `${Math.round((project.spent / project.budget) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="card-modern p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Progression</h2>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="var(--gray-200)" strokeWidth="8" />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="var(--primary-500)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(project.progress / 100) * 351} 351`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[var(--text-primary)]">{project.progress}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* KPIs Radar Chart */}
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Performance KPIs</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={kpiData}>
                  <PolarGrid stroke="var(--gray-200)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar
                    name={project.name}
                    dataKey="A"
                    stroke="var(--primary-500)"
                    fill="var(--primary-500)"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid var(--gray-200)',
                      borderRadius: '8px'
                    }} 
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risks */}
          {project.risks.length > 0 && (
            <div className="card-modern p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">Risques identifiés</h2>
              </div>
              <div className="space-y-3">
                {project.risks.map((risk, idx) => (
                  <div key={idx} className="p-3 bg-red-50 rounded-lg border border-red-100">
                    <p className="text-sm text-red-700">{risk}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Departments */}
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Départements</h2>
            <div className="space-y-3">
              {project.departments.map(deptId => {
                const dept = departments.find(d => d.id === deptId)
                return dept ? (
                  <div key={deptId} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--gray-50)]">
                    <span 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: dept.color }}
                    >
                      {dept.shortName}
                    </span>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{dept.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{dept.manager}</p>
                    </div>
                  </div>
                ) : null
              })}
            </div>
          </div>

          {/* Team */}
          <div className="card-modern p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[var(--primary-500)]" />
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Équipe</h2>
            </div>
            <div className="space-y-2">
              {project.team.map((member, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary-100)] flex items-center justify-center text-sm font-medium text-[var(--primary-600)]">
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm text-[var(--text-secondary)]">{member}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Livrables</h2>
            <ul className="space-y-2">
              {project.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-500)] mt-2" />
                  <span className="text-sm text-[var(--text-secondary)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Recommendations */}
          {projectRecommendations.length > 0 && (
            <div className="card-modern p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-[var(--primary-500)]" />
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">Recommandations IA</h2>
              </div>
              <div className="space-y-3">
                {projectRecommendations.map((rec) => (
                  <div key={rec.id} className="p-3 bg-[var(--primary-50)] rounded-lg border border-[var(--primary-200)]">
                    <p className="font-medium text-[var(--text-primary)] text-sm mb-1">{rec.title}</p>
                    <p className="text-xs text-[var(--text-secondary)] mb-2">{rec.description}</p>
                    <p className="text-xs text-green-600">{rec.estimatedBenefit}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
