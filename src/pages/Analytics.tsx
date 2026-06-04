import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts'
import { projects, departments, monthlyTrends } from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'

const deptBudgetData = departments.map(d => ({
  name: d.shortName,
  budget: d.budget / 1000000,
  used: d.budgetUsed / 1000000,
  remaining: (d.budget - d.budgetUsed) / 1000000
}))

const projectPriorityData = [
  { name: 'Critique', value: projects.filter(p => p.priority === 'critique').length, color: '#ef4444' },
  { name: 'Haute', value: projects.filter(p => p.priority === 'haute').length, color: '#f59e0b' },
  { name: 'Moyenne', value: projects.filter(p => p.priority === 'moyenne').length, color: '#3b82f6' },
  { name: 'Faible', value: projects.filter(p => p.priority === 'faible').length, color: '#10b981' }
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Analytics & KPI</h2>
          <p className="text-sm text-[#94a3b8]">Analyse approfondie des performances</p>
        </div>
        <Badge variant="info" dot pulse />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-[#94a3b8]">Projets actifs</span>
          </div>
          <p className="text-2xl font-bold text-white">{projects.filter(p => p.status === 'en_cours').length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-[#94a3b8]">Performance moyenne</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {Math.round(departments.reduce((acc, d) => acc + d.performance, 0) / departments.length)}%
          </p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-[#94a3b8]">Budget utilisé</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {Math.round((departments.reduce((acc, d) => acc + d.budgetUsed, 0) / departments.reduce((acc, d) => acc + d.budget, 0)) * 100)}%
          </p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-[#94a3b8]">Projets à risque</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {projects.filter(p => p.risks.length > 0 && p.status === 'en_cours').length}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-sm font-semibold text-white mb-4">Budget par Département (M FCFA)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deptBudgetData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)' }} />
              <Legend />
              <Bar dataKey="budget" name="Budget" fill="#3b82f6" />
              <Bar dataKey="used" name="Utilisé" fill="#10b981" />
              <Bar dataKey="remaining" name="Restant" fill="#64748b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-sm font-semibold text-white mb-4">Répartition par Priorité</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie data={projectPriorityData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {projectPriorityData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)' }} />
              <Legend />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="text-sm font-semibold text-white mb-4">Évolution des Revenus</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)' }} />
            <Line type="monotone" dataKey="revenue" name="Revenus" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="expenses" name="Dépenses" stroke="#ef4444" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
