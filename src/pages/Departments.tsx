import { Building2 } from 'lucide-react'
import { departments, projects } from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'
import ProgressBar from '../components/UI/ProgressBar'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

export default function ZenDepartments() {
  const deptProjects = departments.map(d => ({
    name: d.shortName,
    projects: projects.filter(p => p.departments.includes(d.id) && p.status === 'en_cours').length,
    completed: projects.filter(p => p.departments.includes(d.id) && p.status === 'termine').length,
    performance: d.performance,
    budget: Math.round((d.budgetUsed / d.budget) * 100)
  }))

  const radarData = departments.map(d => ({
    subject: d.shortName,
    A: d.performance,
    fullMark: 100
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Départements</h2>
          <p className="text-sm text-[#94a3b8]">Performance par département</p>
        </div>
        <Badge variant="info" dot />
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {departments.map((dept) => (
          <div key={dept.id} className="kpi-card" style={{ borderLeftWidth: '3px', borderLeftColor: dept.color }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${dept.color}20` }}>
                <Building2 className="w-5 h-5" style={{ color: dept.color }} />
              </div>
              <Badge variant={dept.performance >= 90 ? 'excellent' : dept.performance >= 75 ? 'success' : 'warning'} />
            </div>
            <h3 className="text-sm font-semibold text-white">{dept.name}</h3>
            <p className="text-xs text-[#64748b] mb-3">{dept.manager}</p>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <p className="text-xs text-[#64748b]">Équipe</p>
                <p className="text-sm font-medium text-white">{dept.headcount}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748b]">Projets</p>
                <p className="text-sm font-medium text-white">{dept.projectsCount}</p>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#64748b]">Performance</span>
                <span className="text-white">{dept.performance}%</span>
              </div>
              <ProgressBar value={dept.performance} size="sm" showLabel={false} />
            </div>

            <div className="mt-3 pt-3 border-t border-[rgba(148,163,184,0.1)]">
              <div className="flex justify-between text-xs">
                <span className="text-[#64748b]">Budget utilisé</span>
                <span className="text-white">{Math.round((dept.budgetUsed / dept.budget) * 100)}%</span>
              </div>
              <ProgressBar value={Math.round((dept.budgetUsed / dept.budget) * 100)} size="sm" showLabel={false} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-sm font-semibold text-white mb-4">Projets par Département</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deptProjects}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)' }} />
              <Bar dataKey="projects" name="En cours" fill="#3b82f6" />
              <Bar dataKey="completed" name="Terminés" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-sm font-semibold text-white mb-4">Radar des Performances</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="rgba(148,163,184,0.2)" />
              <PolarAngleAxis dataKey="subject" stroke="#94a3b8" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" />
              <Radar name="Performance" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
