import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Brain,
  Zap,
  Target,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import {
  kpiDashboard,
  insights,
  monthlyTrends,
  projects,
  departments
} from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'


export default function TableauStrategique() {
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null)


  const deptPerformanceData = departments.map(d => ({
    name: d.shortName,
    performance: d.performance,
    budget: Math.round((d.budgetUsed / d.budget) * 100)
  }))

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'risk': return 'insight-card-danger'
      case 'trend': return 'insight-card-success'
      case 'anomaly': return 'insight-card-warning'
      case 'opportunity': return 'insight-card-info'
      case 'alert': return 'insight-card-warning'
      default: return 'insight-card-info'
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'risk': return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'trend': return <TrendingUp className="w-4 h-4 text-emerald-400" />
      case 'anomaly': return <Zap className="w-4 h-4 text-amber-400" />
      case 'opportunity': return <Target className="w-4 h-4 text-blue-400" />
      case 'alert': return <AlertTriangle className="w-4 h-4 text-amber-400" />
      default: return <Brain className="w-4 h-4 text-blue-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Score Global Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Global Score Card */}
        <div className="card-premium p-6 flex items-center gap-6">
          <div className="relative w-28 h-28 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle cx="56" cy="56" r="48" fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="8" />
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(kpiDashboard.globalScore / 100) * 301} 301`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{kpiDashboard.globalScore}</span>
              <span className="text-xs text-[#94a3b8]">/100</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-semibold text-white">Score Global</h2>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              {kpiDashboard.scoreChange > 0 ? (
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-400" />
              )}
              <span className={`text-sm font-medium ${kpiDashboard.scoreChange > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {kpiDashboard.scoreChange > 0 ? '+' : ''}{kpiDashboard.scoreChange}%
              </span>
              <span className="text-xs text-[#64748b]">vs mois dernier</span>
            </div>
            <p className="text-xs text-[#94a3b8]">
              Basé sur {projects.length} projets actifs
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpiDashboard.kpis.slice(0, 4).map((kpi) => (
            <div key={kpi.id} className="kpi-card">
              <p className="text-xs text-[#94a3b8] mb-1">{kpi.label}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold text-white">{kpi.value}</span>
                <span className="text-xs text-[#64748b]">{kpi.unit}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {kpi.changeType === 'increase' ? (
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                ) : kpi.changeType === 'decrease' ? (
                  <TrendingDown className="w-3 h-3 text-red-400" />
                ) : null}
                <span className={`text-xs ${kpi.changeType === 'increase' ? 'text-emerald-400' : kpi.changeType === 'decrease' ? 'text-red-400' : 'text-[#94a3b8]'}`}>
                  {kpi.change > 0 ? '+' : ''}{kpi.change}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiDashboard.kpis.slice(4).map((kpi) => (
          <div key={kpi.id} className="kpi-card">
            <p className="text-xs text-[#94a3b8] mb-1">{kpi.label}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-white">{kpi.value}</span>
              <span className="text-xs text-[#64748b]">{kpi.unit}</span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              {kpi.changeType === 'increase' ? (
                <TrendingUp className="w-3 h-3 text-emerald-400" />
              ) : kpi.changeType === 'decrease' ? (
                <TrendingDown className="w-3 h-3 text-red-400" />
              ) : null}
              <span className={`text-xs ${kpi.changeType === 'increase' ? 'text-emerald-400' : kpi.changeType === 'decrease' ? 'text-red-400' : 'text-[#94a3b8]'}`}>
                {kpi.change > 0 ? '+' : ''}{kpi.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="xl:col-span-2 space-y-6">
          {/* Evolution Chart */}
          <div className="chart-container">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white">Évolution Mensuelle</h3>
                <p className="text-xs text-[#64748b]">Performance, revenus et dépenses</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyTrends}>
                <defs>
                  <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '8px' }}
                  labelStyle={{ color: '#f8fafc' }}
                  itemStyle={{ color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="performance" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPerformance)" strokeWidth={2} />
                <Area type="monotone" dataKey="projects" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Department Performance */}
          <div className="chart-container">
            <h3 className="text-sm font-semibold text-white mb-4">Performance par Département</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deptPerformanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} domain={[0, 100]} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} width={40} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '8px' }}
                  labelStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="performance" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column - Insights IA */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Insights IA</h3>
            </div>
            <Badge variant="info" dot pulse />
          </div>

          <div className="space-y-3">
            {insights.slice(0, 5).map((insight) => (
              <div
                key={insight.id}
                className={`insight-card ${getInsightColor(insight.type)} cursor-pointer`}
                onClick={() => setSelectedInsight(selectedInsight === insight.id ? null : insight.id)}
              >
                <div className="flex items-start gap-3">
                  {getInsightIcon(insight.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{insight.title}</p>
                    <p className="text-xs text-[#94a3b8] mt-1 line-clamp-2">{insight.message}</p>
                    
                    {selectedInsight === insight.id && (
                      <div className="mt-3 pt-3 border-t border-[rgba(148,163,184,0.2)]">
                        <p className="text-xs text-[#64748b] mb-2">Recommandation :</p>
                        <p className="text-xs text-[#94a3b8]">{insight.recommendation}</p>
                        {insight.metric && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="text-xs text-[#64748b]">{insight.metric.label}:</span>
                            <span className="text-sm font-semibold text-white">{insight.metric.value}{insight.metric.unit}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] text-[#64748b]">
                        {new Date(insight.timestamp).toLocaleDateString('fr-FR')}
                      </span>
                      <ArrowRight className="w-3 h-3 text-[#64748b] ml-auto" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-2 text-xs text-blue-400 hover:text-blue-300 transition-colors border border-dashed border-[rgba(59,130,246,0.3)] rounded-lg hover:bg-[rgba(59,130,246,0.05)]">
            Voir tous les insights
          </button>
        </div>
      </div>

      {/* Projects Quick View */}
      <div className="card-premium p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Projets en cours</h3>
            <p className="text-xs text-[#64748b]">Aperçu des projets actifs</p>
          </div>
          <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
            Voir tout <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.filter(p => p.status === 'en_cours').slice(0, 6).map((project) => (
            <div key={project.id} className="bg-[rgba(148,163,184,0.05)] rounded-lg p-4 border border-[rgba(148,163,184,0.1)] hover:border-[rgba(59,130,246,0.3)] transition-colors">
              <div className="flex items-start justify-between mb-2">
                <Badge variant={project.priority === 'critique' ? 'haute' : project.priority === 'haute' ? 'moyenne' : 'faible'} />
                <span className="text-xs text-[#64748b]">{project.progress}%</span>
              </div>
              <h4 className="text-sm font-medium text-white mb-1">{project.name}</h4>
              <p className="text-xs text-[#64748b] mb-3">{project.client}</p>
              <div className="w-full bg-[rgba(148,163,184,0.15)] rounded-full h-1.5">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
