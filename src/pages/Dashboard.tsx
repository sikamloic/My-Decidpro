import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  TrendingUp,
  Target,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import { globalKPIs, priorityProjects, aiRecommendations, monthlyTrends } from '../data/zenData'

export default function Dashboard() {
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null)
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null)

  // Weekly data for each month - with crossing curves and budget overruns
  const weeklyData: Record<string, any[]> = {
    'Jan': [
      { week: 'S1', budget: 12000000, expenses: 10000000 },
      { week: 'S2', budget: 12000000, expenses: 13000000 },
      { week: 'S3', budget: 12000000, expenses: 9500000 },
      { week: 'S4', budget: 12000000, expenses: 7500000 },
    ],
    'Fév': [
      { week: 'S1', budget: 13000000, expenses: 11000000 },
      { week: 'S2', budget: 13000000, expenses: 14000000 },
      { week: 'S3', budget: 13000000, expenses: 11500000 },
      { week: 'S4', budget: 13000000, expenses: 6000000 },
    ],
    'Mar': [
      { week: 'S1', budget: 12000000, expenses: 10500000 },
      { week: 'S2', budget: 12000000, expenses: 13500000 },
      { week: 'S3', budget: 12000000, expenses: 11000000 },
      { week: 'S4', budget: 12000000, expenses: 8000000 },
    ],
    'Avr': [
      { week: 'S1', budget: 15000000, expenses: 13000000 },
      { week: 'S2', budget: 15000000, expenses: 16000000 },
      { week: 'S3', budget: 15000000, expenses: 14000000 },
      { week: 'S4', budget: 15000000, expenses: 7000000 },
    ],
    'Mai': [
      { week: 'S1', budget: 14500000, expenses: 12500000 },
      { week: 'S2', budget: 14500000, expenses: 15500000 },
      { week: 'S3', budget: 14500000, expenses: 13000000 },
      { week: 'S4', budget: 14500000, expenses: 8500000 },
    ],
    'Juin': [
      { week: 'S1', budget: 15000000, expenses: 13500000 },
      { week: 'S2', budget: 15000000, expenses: 16500000 },
      { week: 'S3', budget: 15000000, expenses: 14500000 },
      { week: 'S4', budget: 15000000, expenses: 9000000 },
    ],
  }

  const currentData = selectedMonth ? weeklyData[selectedMonth] : monthlyTrends

  return (
    <div className="space-y-6">
      {/* Score global et KPIs principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Global */}
        <div className="score-card flex items-center gap-6">
          <div className="relative w-28 h-28 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="56" cy="56" r="48" fill="none" stroke="var(--gray-200)" strokeWidth="8" />
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="var(--primary-500)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(globalKPIs.globalScore / 100) * 301} 301`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-[var(--text-primary)]">{globalKPIs.globalScore}</span>
              <span className="text-xs text-[var(--text-muted)]">/100</span>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Score Global</h2>
            <div className="flex items-center gap-2 mt-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-green-600">+{globalKPIs.scoreChange}%</span>
              <span className="text-xs text-[var(--text-muted)]">vs mois dernier</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-2">
              Basé sur {globalKPIs.activeProjects} projets actifs
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="kpi-card-modern">
            <div className="flex items-center gap-2 mb-1">
              <FolderKanban className="w-4 h-4 text-[var(--primary-500)]" />
              <span className="text-xs text-[var(--text-muted)]">Projets actifs</span>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{globalKPIs.activeProjects}</p>
          </div>
          
          <div className="kpi-card-modern">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-[var(--text-muted)]">Performance</span>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{globalKPIs.performanceRate}%</p>
          </div>
          
          <div className="kpi-card-modern">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-[var(--text-muted)]">Objectifs</span>
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{globalKPIs.objectivesAchieved}%</p>
          </div>
        </div>
      </div>

      {/* Accès rapide - mis en avant */}
      <div className="card-modern p-6 border-2 border-[var(--primary-200)]">
        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[var(--primary-500)]" />
          Accès rapide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Link to="/simulation" className="btn-primary w-full justify-center">
            <span className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" />
              Simulation
            </span>
          </Link>
          <Link to="/analyse" className="btn-primary w-full justify-center">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Prévisions
            </span>
          </Link>
          <Link to="/projets" className="btn-secondary w-full justify-center">
            <span className="flex items-center gap-2">
              <FolderKanban className="w-4 h-4" />
              Projets
            </span>
          </Link>
          <Link to="/risques" className="btn-secondary w-full justify-center">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Risques
            </span>
          </Link>
        </div>
      </div>

      {/* Projets prioritaires */}
      <div className="card-modern p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Projets nécessitant une attention immédiate
            </h2>
          </div>
          <Link to="/projets" className="btn-ghost text-sm">
            Voir tous <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {priorityProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projets/${project.id}`}
              className="card-modern p-4 hover:border-[var(--primary-300)] transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <span className={`badge-modern ${
                  project.riskLevel === 'critical' ? 'badge-red' :
                  project.riskLevel === 'high' ? 'badge-amber' :
                  project.riskLevel === 'medium' ? 'badge-blue' : 'badge-green'
                }`}>
                  {project.delayProbability}% risque
                </span>
                <span className="text-xs text-[var(--text-muted)]">{project.progress}%</span>
              </div>
              <h3 className="font-medium text-[var(--text-primary)] mb-1">{project.name}</h3>
              <p className="text-xs text-[var(--text-muted)] mb-3">{project.client}</p>
              <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    project.progress >= 70 ? 'bg-green-500' :
                    project.progress >= 40 ? 'bg-[var(--primary-500)]' : 'bg-amber-500'
                  }`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-6">
          {/* Recommandations IA */}
          <div className="card-modern p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[var(--primary-500)]" />
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Recommandations IA du jour
              </h2>
            </div>

            <div className="space-y-3">
              {aiRecommendations.slice(0, 3).map((rec) => (
                <div
                  key={rec.id}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedRecommendation === rec.id
                      ? 'border-[var(--primary-300)] bg-[var(--primary-50)]'
                      : 'border-[var(--gray-200)] hover:border-[var(--primary-200)]'
                  }`}
                  onClick={() => setSelectedRecommendation(
                    selectedRecommendation === rec.id ? null : rec.id
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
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
                      
                      {selectedRecommendation === rec.id && (
                        <div className="mt-3 pt-3 border-t border-[var(--gray-200)]">
                          <p className="text-sm text-[var(--text-secondary)] mb-2">
                            <strong>Impact :</strong> {rec.impact}
                          </p>
                          <p className="text-sm text-[var(--text-secondary)] mb-2">
                            <strong>Bénéfice estimé :</strong> {rec.estimatedBenefit}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {rec.actions.map((action, idx) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-1 bg-[var(--gray-100)] text-[var(--text-secondary)] rounded-full"
                              >
                                {action}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <ChevronRight className={`w-5 h-5 text-[var(--text-muted)] transition-transform ${
                      selectedRecommendation === rec.id ? 'rotate-90' : ''
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Graphique d'évolution */}
          <div className="card-modern p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Évolution globale
              </h2>
              <div className="flex gap-2">
                {Object.keys(weeklyData).map((month) => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(selectedMonth === month ? null : month)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      selectedMonth === month
                        ? 'bg-[var(--primary-500)] text-white'
                        : 'bg-[var(--gray-100)] text-[var(--text-secondary)] hover:bg-[var(--gray-200)]'
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={currentData}>
                <defs>
                  <linearGradient id="colorBudget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
                <XAxis 
                  dataKey={selectedMonth ? 'week' : 'month'} 
                  stroke="var(--gray-400)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--gray-400)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid var(--gray-200)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="budget"
                  name="Budget mensuel"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorBudget)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Dépenses effectuées"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#colorExpenses)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column - Budget */}
        <div className="space-y-6">
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Budget global
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[var(--text-secondary)]">Consommé</span>
                <span className="font-semibold text-[var(--text-primary)]">{globalKPIs.budgetConsumed}%</span>
              </div>
              <div className="w-full bg-[var(--gray-200)] rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    globalKPIs.budgetConsumed > 80 ? 'bg-red-500' :
                    globalKPIs.budgetConsumed > 60 ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${globalKPIs.budgetConsumed}%` }}
                />
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {globalKPIs.budgetConsumed}% du budget annuel consommé
              </p>
            </div>
          </div>

          {/* Accès rapide */}
          <div className="card-modern p-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Accès rapide
            </h2>
            <div className="space-y-2">
              <Link to="/analyse" className="btn-secondary w-full justify-between">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Prévisions
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/risques" className="btn-secondary w-full justify-between">
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Risques
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/administration" className="btn-secondary w-full justify-between">
                <span className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Administration
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
