import { AlertTriangle, Shield, AlertOctagon, CheckCircle2 } from 'lucide-react'
import { risks, projects } from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'
import ProgressBar from '../components/UI/ProgressBar'

export default function Risques() {
  const activeRisks = risks.filter(r => r.status === 'actif')
  const criticalRisks = activeRisks.filter(r => r.severity === 'high' || r.severity === 'critical')
  const byType = {
    delai: activeRisks.filter(r => r.type === 'delai'),
    budget: activeRisks.filter(r => r.type === 'budget'),
    technique: activeRisks.filter(r => r.type === 'technique'),
    ressources: activeRisks.filter(r => r.type === 'ressources')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Risques & Alertes</h2>
          <p className="text-sm text-[#94a3b8]">Monitoring des risques et alertes stratégiques</p>
        </div>
        <Badge variant={criticalRisks.length > 0 ? 'haute' : 'moyenne'} dot pulse />
      </div>

      {/* Risk Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <AlertOctagon className="w-4 h-4 text-red-400" />
            <span className="text-xs text-[#94a3b8]">Risques critiques</span>
          </div>
          <p className="text-2xl font-bold text-white">{criticalRisks.length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-[#94a3b8]">Risques actifs</span>
          </div>
          <p className="text-2xl font-bold text-white">{activeRisks.length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-[#94a3b8]">Projets protégés</span>
          </div>
          <p className="text-2xl font-bold text-white">{projects.filter(p => p.risks.length === 0).length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-[#94a3b8]">Risques résolus</span>
          </div>
          <p className="text-2xl font-bold text-white">{risks.filter(r => r.status === 'resolu').length}</p>
        </div>
      </div>

      {/* Risk Categories */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(byType).map(([type, items]) => (
          <div key={type} className="card-premium p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white capitalize">{type === 'delai' ? 'Délai' : type === 'budget' ? 'Budget' : type === 'technique' ? 'Technique' : 'Ressources'}</span>
              <span className="text-lg font-bold text-white">{items.length}</span>
            </div>
            <ProgressBar value={items.length * 12} showLabel={false} size="sm" />
          </div>
        ))}
      </div>

      {/* Risk List */}
      <div className="card-premium p-0 overflow-hidden">
        <div className="p-4 border-b border-[rgba(148,163,184,0.1)]">
          <h3 className="text-sm font-semibold text-white">Liste des Risques Actifs</h3>
        </div>
        <div className="divide-y divide-[rgba(148,163,184,0.1)]">
          {activeRisks.map((risk) => (
            <div key={risk.id} className="p-4 hover:bg-[rgba(148,163,184,0.05)] transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={risk.severity === 'high' || risk.severity === 'critical' ? 'haute' : 'moyenne'} />
                    <span className="text-xs text-[#64748b]">{risk.projectName || risk.departmentName}</span>
                  </div>
                  <h4 className="text-sm font-medium text-white mb-1">{risk.description}</h4>
                  <p className="text-xs text-[#94a3b8]">Probabilité: {risk.probability}% | Impact: {risk.impact}%</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#64748b]">Responsable</p>
                  <p className="text-sm text-white">{risk.owner}</p>
                </div>
              </div>
              <div className="mt-3 p-2 bg-[rgba(148,163,184,0.05)] rounded">
                <p className="text-xs text-[#64748b]">Mitigation: <span className="text-[#94a3b8]">{risk.mitigation}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
