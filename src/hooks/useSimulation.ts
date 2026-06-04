import { useState, useMemo, useCallback } from 'react'
import { simulationScenarios } from '../data/zenData'

export interface SimulationParams {
  budgetVariation: number
  resourceVariation: number
  timelineVariation: number
}

export interface SimulationResult {
  scenarioId: string
  params: SimulationParams
  impacts: {
    revenue: number
    performance: number
    risk: number
    delay: number
  }
  timestamp: Date
}

export function useSimulation() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [customParams, setCustomParams] = useState<SimulationParams>({
    budgetVariation: 0,
    resourceVariation: 0,
    timelineVariation: 0
  })
  const [results, setResults] = useState<SimulationResult[]>([])

  const scenarios = useMemo(() => simulationScenarios, [])

  const selectedScenarioData = useMemo(() => 
    scenarios.find(s => s.id === selectedScenario),
    [selectedScenario, scenarios]
  )

  const runSimulation = useCallback((params: SimulationParams, scenarioId?: string) => {
    const revenueImpact = params.budgetVariation * 0.5 + params.resourceVariation * 0.3
    const performanceImpact = params.budgetVariation * 0.3 + params.resourceVariation * 0.4 - params.timelineVariation * 0.2
    const riskImpact = -params.budgetVariation * 0.2 - params.resourceVariation * 0.3 + params.timelineVariation * 0.4
    const delayImpact = params.timelineVariation * 2 - params.resourceVariation * 0.5

    const result: SimulationResult = {
      scenarioId: scenarioId || 'custom',
      params,
      impacts: {
        revenue: Math.round(revenueImpact),
        performance: Math.round(performanceImpact),
        risk: Math.round(riskImpact),
        delay: Math.round(delayImpact)
      },
      timestamp: new Date()
    }

    setResults(prev => [...prev, result])
    return result
  }, [])

  const runScenario = useCallback((scenarioId: string) => {
    const scenario = scenarios.find(s => s.id === scenarioId)
    if (!scenario) return

    const params: SimulationParams = {
      budgetVariation: scenario.impacts.revenue / 2,
      resourceVariation: scenario.impacts.performance / 3,
      timelineVariation: scenario.impacts.delay / 2
    }

    return runSimulation(params, scenarioId)
  }, [scenarios, runSimulation])

  const clearResults = useCallback(() => {
    setResults([])
  }, [])

  return {
    scenarios,
    selectedScenario,
    setSelectedScenario,
    selectedScenarioData,
    customParams,
    setCustomParams,
    results,
    runSimulation,
    runScenario,
    clearResults,
  }
}
