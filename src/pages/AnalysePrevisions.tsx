
import { TrendingUp, AlertTriangle, ArrowRight, RefreshCw, DollarSign, Activity, Zap } from 'lucide-react'
import { departments, projects } from '../data/zenData'
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart
} from 'recharts'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

const getLastSyncTime = () => {
  const now = new Date()
  return now.toLocaleString('fr-FR', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

export default function AnalysePrevisions() {
  // Generate historical data (real past performance)
  const historicalData = [
    { month: 'Jan', performance: 82, revenue: 8500000, type: 'historical' },
    { month: 'Fev', performance: 84, revenue: 9200000, type: 'historical' },
    { month: 'Mar', performance: 86, revenue: 9800000, type: 'historical' },
    { month: 'Avr', performance: 85, revenue: 9500000, type: 'historical' },
    { month: 'Mai', performance: 88, revenue: 10500000, type: 'historical' },
    { month: 'Juin', performance: 87, revenue: 10200000, type: 'historical' },
  ]

  // Generate forecast data (My DeciPro predictions)
  const forecastData = [
    { month: 'Juil', performance: 89, revenue: 10800000, type: 'forecast', confidence: 92 },
    { month: 'Aout', performance: 90, revenue: 11200000, type: 'forecast', confidence: 88 },
    { month: 'Sep', performance: 91, revenue: 11500000, type: 'forecast', confidence: 85 },
    { month: 'Oct', performance: 92, revenue: 11800000, type: 'forecast', confidence: 82 },
    { month: 'Nov', performance: 93, revenue: 12200000, type: 'forecast', confidence: 78 },
    { month: 'Dec', performance: 94, revenue: 12500000, type: 'forecast', confidence: 75 },
  ]

  const combinedData = [...historicalData, ...forecastData]

  // Department forecasts
  const departmentForecasts = departments.map(dept => {
    const riskLevel = dept.performance < 85 ? 'eleve' : dept.performance < 90 ? 'moyen' : 'faible'
    const trend = dept.performance > 88 ? 'hausse' : dept.performance > 82 ? 'stable' : 'baisse'
    const recommendation = dept.performance < 85 
      ? 'Renforcer lequipe et reviser les objectifs' 
      : dept.performance < 90 
      ? 'Maintenir la strategie actuelle' 
      : 'Opportunite dextension de projet'
    
    return {
      ...dept,
      forecastPerformance: dept.performance + (Math.random() * 6 - 2),
      riskLevel,
      trend,
      recommendation
    }
  })

  // Project forecasts
  const projectForecasts = projects.map(proj => {
    const delayRisk = proj.progress < 50 ? 'eleve' : proj.progress < 75 ? 'moyen' : 'faible'
    const budgetRisk = (proj.spent / proj.budget) > 0.8 ? 'eleve' : (proj.spent / proj.budget) > 0.6 ? 'moyen' : 'faible'
    const successProbability = proj.progress > 80 ? 95 : proj.progress > 50 ? 85 : 70
    const confidence = 85 + Math.random() * 10
    
    return {
      ...proj,
      delayRisk,
      budgetRisk,
      successProbability,
      confidence,
      estimatedEndDate: new Date(Date.now() + (100 - proj.progress) * 86400000 * 2).toLocaleDateString('fr-FR')
    }
  })

  // My DeciPro recommendations
  const recommendations = [
    {
      id: 1,
      priority: 'haute',
      category: 'Ressources',
      action: 'Reaffecter 2 developpeurs du projet "Refonte SI" vers "Campagne Digitale"',
      impact: { delay: '-15 jours', cost: '0%', performance: '+12%' },
      reason: 'Campagne Digitale presente un risque de retard eleve (progression 45%)'
    },
    {
      id: 2,
      priority: 'haute',
      category: 'Budget',
      action: 'Reviser le budget du projet "Application Mobile" de +15%',
      impact: { delay: '-10 jours', cost: '+15%', performance: '+18%' },
      reason: 'Depenses actuelles a 85% du budget avec seulement 60% de progression'
    },
    {
      id: 3,
      priority: 'moyenne',
      category: 'Performance',
      action: 'Renforcer lequipe Marketing avec 1 analyste senior',
      impact: { delay: '0 jours', cost: '+5%', performance: '+8%' },
      reason: 'Departement Marketing sous-performe (82% vs objectif 90%)'
    },
    {
      id: 4,
      priority: 'moyenne',
      category: 'Risques',
      action: 'Mettre en place un plan de mitigation pour le projet "Formation"',
      impact: { delay: '-5 jours', cost: '+3%', performance: '+5%' },
      reason: '3 risques critiques identifies necessitant une attention immediate'
    },
    {
      id: 5,
      priority: 'basse',
      category: 'Opportunite',
      action: 'Etendre le perimetre du projet "Audit Comptable"',
      impact: { delay: '+5 jours', cost: '+8%', performance: '+15%' },
      reason: 'Performance excellente (95%) avec marge budgetaire disponible'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header with ZEN Manager sync indicator */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Analyse & Previsions</h2>
          <p className="text-sm text-[var(--text-muted)]">Predictions, risques et decisions strategiques</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
          <RefreshCw className="w-4 h-4 text-green-600" />
          <div className="text-xs">
            <span className="font-medium text-green-700">Synchronise avec ZEN Manager</span>
            <span className="text-green-600 ml-2">Derniere sync : {getLastSyncTime()}</span>
          </div>
        </div>
      </div>

      {/* Enriched KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-modern p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[var(--primary-500)]" />
              <span className="text-sm text-[var(--text-muted)]">Performance previsionnelle</span>
            </div>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">92%</span>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">91.5%</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Probabilite de realisation : 88%</p>
          <p className="text-xs text-[var(--text-muted)]">Source : ZEN Manager</p>
        </div>

        <div className="card-modern p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-500" />
              <span className="text-sm text-[var(--text-muted)]">Revenus prevus (6 mois)</span>
            </div>
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">+12%</span>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">{formatCFA(70000000)}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Confiance : 85%</p>
          <p className="text-xs text-[var(--text-muted)]">Source : ZEN Manager</p>
        </div>

        <div className="card-modern p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span className="text-sm text-[var(--text-muted)]">Projets sous surveillance</span>
            </div>
            <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-full">3</span>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">4</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Risque de retard eleve</p>
          <p className="text-xs text-[var(--text-muted)]">Source : ZEN Manager</p>
        </div>

        <div className="card-modern p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-red-500" />
              <span className="text-sm text-[var(--text-muted)]">Risques identifies</span>
            </div>
            <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">2 critiques</span>
          </div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">12</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Necessitent une action</p>
          <p className="text-xs text-[var(--text-muted)]">Source : ZEN Manager</p>
        </div>
      </div>

      {/* Main Chart: Historical vs Forecast */}
      <div className="card-modern p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">Evolution : Donnees historiques vs Previsions My DeciPro</h3>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--primary-500)]" />
              <span className="text-[var(--text-muted)]">Historique reel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--primary-300)] border-2 border-dashed border-[var(--primary-500)]" />
              <span className="text-[var(--text-muted)]">Prevision My DeciPro</span>
            </div>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedData}>
              <defs>
                <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-500)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary-500)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-300)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary-300)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
              <XAxis dataKey="month" stroke="var(--gray-400)" fontSize={12} />
              <YAxis stroke="var(--gray-400)" fontSize={12} domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid var(--gray-200)',
                  borderRadius: '8px'
                }}
              />
              <Area
                dataKey="performance"
                stroke="var(--primary-500)"
                strokeWidth={2}
                fill="url(#colorHistorical)"
                name="Historique"
              />
              <Area
                dataKey="performance"
                stroke="var(--primary-500)"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#colorForecast)"
                name="Prevision"
                data={forecastData}
              />
              <Legend />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Forecasts */}
      <div className="card-modern p-6">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Previsions par departement</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--gray-200)]">
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Departement</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Performance actuelle</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Performance prevue</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Tendance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Niveau de risque</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Recommandation</th>
              </tr>
            </thead>
            <tbody>
              {departmentForecasts.map((dept) => (
                <tr key={dept.id} className="border-b border-[var(--gray-100)]">
                  <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{dept.name}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-[var(--text-primary)]">{dept.performance}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-green-600">{dept.forecastPerformance.toFixed(1)}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      dept.trend === 'hausse' ? 'bg-green-100 text-green-700' :
                      dept.trend === 'stable' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {dept.trend}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${
                      dept.riskLevel === 'faible' ? 'text-green-500' :
                      dept.riskLevel === 'moyen' ? 'text-amber-500' :
                      'text-red-500'
                    }`}>
                      {dept.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-[var(--text-secondary)]">{dept.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Project Forecasts */}
      <div className="card-modern p-6">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Previsions par projet</h3>
        <div className="space-y-4">
          {projectForecasts.map((proj) => (
            <div 
              key={proj.id} 
              className={`p-4 rounded-xl border ${
                proj.delayRisk === 'eleve' || proj.budgetRisk === 'eleve' 
                  ? 'bg-red-50 border-red-200' 
                  : proj.delayRisk === 'moyen' || proj.budgetRisk === 'moyen'
                  ? 'bg-amber-50 border-amber-200'
                  : 'bg-[var(--gray-50)] border-[var(--gray-200)]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-medium text-[var(--text-primary)]">{proj.name}</h4>
                  <p className="text-xs text-[var(--text-muted)]">Client : {proj.client}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[var(--text-primary)]">Probabilite de reussite</p>
                  <p className="text-lg font-bold text-green-600">{proj.successProbability}%</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-[var(--text-muted)]">Progression actuelle</span>
                  <p className="font-medium text-[var(--text-primary)]">{proj.progress}%</p>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Date probable de fin</span>
                  <p className="font-medium text-[var(--text-primary)]">{proj.estimatedEndDate}</p>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Risque de retard</span>
                  <p className={`font-medium ${
                    proj.delayRisk === 'faible' ? 'text-green-500' :
                    proj.delayRisk === 'moyen' ? 'text-amber-500' :
                    'text-red-500'
                  }`}>{proj.delayRisk}</p>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Risque budgetaire</span>
                  <p className={`font-medium ${
                    proj.budgetRisk === 'faible' ? 'text-green-500' :
                    proj.budgetRisk === 'moyen' ? 'text-amber-500' :
                    'text-red-500'
                  }`}>{proj.budgetRisk}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[var(--gray-200)]">
                <span className="text-xs text-[var(--text-muted)]">Niveau de confiance de la prevision : </span>
                <span className="text-xs font-medium text-[var(--text-primary)]">{proj.confidence.toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* My DeciPro Recommendations */}
      <div className="card-modern p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-[var(--primary-500)]" />
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">Decisions recommandees par My DeciPro</h3>
          <span className="text-xs px-2 py-1 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full">Base sur ZEN Manager</span>
        </div>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div 
              key={rec.id}
              className={`p-4 rounded-xl border-l-4 ${
                rec.priority === 'haute' ? 'border-l-red-500 bg-red-50' :
                rec.priority === 'moyenne' ? 'border-l-amber-500 bg-amber-50' :
                'border-l-green-500 bg-green-50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      rec.priority === 'haute' ? 'bg-red-100 text-red-700' :
                      rec.priority === 'moyenne' ? 'bg-amber-100 text-amber-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      Priorite {rec.priority}
                    </span>
                    <span className="text-xs px-2 py-1 bg-[var(--gray-200)] text-[var(--text-secondary)] rounded-full">
                      {rec.category}
                    </span>
                  </div>
                  <p className="font-medium text-[var(--text-primary)]">{rec.action}</p>
                  <p className="text-sm text-[var(--text-muted)] mt-1">{rec.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[var(--gray-200)]">
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
                  <span className="text-xs text-[var(--text-muted)]">Impact delais : </span>
                  <span className={`text-xs font-medium ${rec.impact.delay.startsWith('-') ? 'text-green-600' : 'text-red-600'}`}>
                    {rec.impact.delay}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-[var(--text-muted)]" />
                  <span className="text-xs text-[var(--text-muted)]">Impact couts : </span>
                  <span className={`text-xs font-medium ${rec.impact.cost.startsWith('-') ? 'text-green-600' : 'text-red-600'}`}>
                    {rec.impact.cost}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[var(--text-muted)]" />
                  <span className="text-xs text-[var(--text-muted)]">Impact performance : </span>
                  <span className="text-xs font-medium text-green-600">{rec.impact.performance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
