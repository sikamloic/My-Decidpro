import { useState } from 'react'
import { Calculator, ArrowRight, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { simulationScenarios } from '../data/zenData'


export default function Simulation() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [customBudget, setCustomBudget] = useState<string>('')
  const [customResource, setCustomResource] = useState<string>('')
  const [customDescription, setCustomDescription] = useState<string>('')
  const [simulationResult, setSimulationResult] = useState<any>(null)

  const scenario = selectedScenario ? simulationScenarios.find(s => s.id === selectedScenario) : null

  const handleSimulate = () => {
    if (customBudget || customResource) {
      const budgetChange = parseInt(customBudget) || 0
      const resourceChange = parseInt(customResource) || 0
      
      // Calculate impacts based on custom values
      const revenueImpact = budgetChange > 0 ? Math.min(budgetChange * 0.8, 50) : Math.max(budgetChange * 0.5, -30)
      const performanceImpact = resourceChange > 0 ? Math.min(resourceChange * 2, 20) : Math.max(resourceChange * 3, -25)
      const riskImpact = resourceChange < 0 ? Math.abs(resourceChange) * 5 : -Math.abs(resourceChange) * 2
      const delayImpact = resourceChange < 0 ? Math.abs(resourceChange) * 3 : -Math.abs(resourceChange) * 1

      setSimulationResult({
        name: customDescription || 'Simulation personnalisée',
        impacts: {
          revenue: Math.round(revenueImpact),
          performance: Math.round(performanceImpact),
          risk: Math.round(riskImpact),
          delay: Math.round(delayImpact)
        }
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Simulation</h2>
        <p className="text-sm text-[var(--text-muted)]">Testez différents scénarios et visualisez leurs impacts</p>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {simulationScenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedScenario(s.id)}
            className={`card-modern p-5 text-left transition-all ${
              selectedScenario === s.id
                ? 'border-[var(--primary-500)] bg-[var(--primary-50)]'
                : 'hover:border-[var(--primary-300)]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--primary-100)] flex items-center justify-center flex-shrink-0">
                <Calculator className="w-5 h-5 text-[var(--primary-600)]" />
              </div>
              <div>
                <h3 className="font-medium text-[var(--text-primary)] mb-1">{s.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{s.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Custom Simulation */}
      <div className="card-modern p-6">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Simulation personnalisée</h3>
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm text-[var(--text-muted)] mb-2">Description de la simulation</label>
            <textarea
              placeholder="Décrivez la simulation que vous souhaitez effectuer..."
              value={customDescription}
              onChange={(e) => setCustomDescription(e.target.value)}
              className="input-modern min-h-[80px]"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[var(--text-muted)] mb-2">Variation budget (%)</label>
              <input
                type="number"
                placeholder="Ex: 20"
                value={customBudget}
                onChange={(e) => setCustomBudget(e.target.value)}
                className="input-modern"
              />
            </div>
            <div>
              <label className="block text-sm text-[var(--text-muted)] mb-2">Transfert ressources (personnes)</label>
              <input
                type="number"
                placeholder="Ex: -2"
                value={customResource}
                onChange={(e) => setCustomResource(e.target.value)}
                className="input-modern"
              />
            </div>
          </div>
        </div>
        <button onClick={handleSimulate} className="btn-primary">
          <Calculator className="w-4 h-4" />
          Simuler
        </button>
      </div>

      {/* Results */}
      {simulationResult && (
        <div className="card-modern p-6 animate-fadeIn">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-[var(--primary-500)]" />
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Résultats de la simulation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className={`w-4 h-4 ${simulationResult.impacts.revenue >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact revenus</span>
              </div>
              <p className={`text-2xl font-bold ${simulationResult.impacts.revenue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {simulationResult.impacts.revenue >= 0 ? '+' : ''}{simulationResult.impacts.revenue}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className={`w-4 h-4 ${simulationResult.impacts.performance >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact performance</span>
              </div>
              <p className={`text-2xl font-bold ${simulationResult.impacts.performance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {simulationResult.impacts.performance >= 0 ? '+' : ''}{simulationResult.impacts.performance}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className={`w-4 h-4 ${simulationResult.impacts.risk <= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact risques</span>
              </div>
              <p className={`text-2xl font-bold ${simulationResult.impacts.risk <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {simulationResult.impacts.risk >= 0 ? '+' : ''}{simulationResult.impacts.risk}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight className={`w-4 h-4 ${simulationResult.impacts.delay <= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact délais</span>
              </div>
              <p className={`text-2xl font-bold ${simulationResult.impacts.delay <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {simulationResult.impacts.delay >= 0 ? '+' : ''}{simulationResult.impacts.delay} jours
              </p>
            </div>
          </div>

          <div className="p-4 bg-[var(--primary-50)] rounded-xl border border-[var(--primary-200)]">
            <h4 className="font-medium text-[var(--text-primary)] mb-2">Recommandation</h4>
            <p className="text-sm text-[var(--text-secondary)]">
              Basé sur cette simulation personnalisée : "{simulationResult.name}", l'impact sur la performance globale est 
              {simulationResult.impacts.performance > 0 ? ' positif' : ' négatif'}.
              {simulationResult.impacts.risk < 0 && ' Les risques sont également réduits.'}
            </p>
          </div>
        </div>
      )}

      {scenario && (
        <div className="card-modern p-6 animate-fadeIn">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-[var(--primary-500)]" />
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Résultats de la simulation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className={`w-4 h-4 ${scenario.impacts.revenue >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact revenus</span>
              </div>
              <p className={`text-2xl font-bold ${scenario.impacts.revenue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {scenario.impacts.revenue >= 0 ? '+' : ''}{scenario.impacts.revenue}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className={`w-4 h-4 ${scenario.impacts.performance >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact performance</span>
              </div>
              <p className={`text-2xl font-bold ${scenario.impacts.performance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {scenario.impacts.performance >= 0 ? '+' : ''}{scenario.impacts.performance}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className={`w-4 h-4 ${scenario.impacts.risk <= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact risques</span>
              </div>
              <p className={`text-2xl font-bold ${scenario.impacts.risk <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {scenario.impacts.risk >= 0 ? '+' : ''}{scenario.impacts.risk}%
              </p>
            </div>

            <div className="p-4 bg-[var(--gray-50)] rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight className={`w-4 h-4 ${scenario.impacts.delay <= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-xs text-[var(--text-muted)]">Impact délais</span>
              </div>
              <p className={`text-2xl font-bold ${scenario.impacts.delay <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {scenario.impacts.delay >= 0 ? '+' : ''}{scenario.impacts.delay} jours
              </p>
            </div>
          </div>

          <div className="p-4 bg-[var(--primary-50)] rounded-xl border border-[var(--primary-200)]">
            <h4 className="font-medium text-[var(--text-primary)] mb-2">Recommandation</h4>
            <p className="text-sm text-[var(--text-secondary)]">
              Basé sur cette simulation, le scénario "{scenario.name}" présente un impact 
              {scenario.impacts.performance > 0 ? 'positif' : 'négatif'} sur la performance globale.
              {scenario.impacts.risk < 0 && ' Les risques sont également réduits.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
