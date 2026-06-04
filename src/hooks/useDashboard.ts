import { useMemo } from 'react'
import { projects, departments, aiRecommendations, priorityProjects, globalKPIs } from '../data/zenData'

export function useDashboard() {
  const globalScore = useMemo(() => globalKPIs.globalScore, [])

  const kpis = useMemo(() => ({
    activeProjects: globalKPIs.activeProjects,
    performanceRate: globalKPIs.performanceRate,
    objectivesAchieved: globalKPIs.objectivesAchieved,
    criticalRisks: globalKPIs.criticalRisks,
    budgetConsumed: globalKPIs.budgetConsumed,
    scoreChange: globalKPIs.scoreChange
  }), [])

  const priorityProjectsList = useMemo(() => priorityProjects, [])

  const recommendations = useMemo(() => 
    aiRecommendations.filter(r => r.priority === 'critical' || r.priority === 'high').slice(0, 3),
    []
  )

  const departmentBudgets = useMemo(() => {
    return departments.map(dept => ({
      ...dept,
      utilization: Math.round((dept.budgetUsed / dept.budget) * 100),
      status: dept.budgetUsed > dept.budget ? 'exceeded' : dept.budgetUsed > dept.budget * 0.9 ? 'warning' : 'ok'
    }))
  }, [])

  const activeProjects = useMemo(() => 
    projects.filter(p => p.status === 'en_cours'),
    []
  )

  const atRiskProjects = useMemo(() =>
    projects.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical'),
    []
  )

  const stats = useMemo(() => ({
    activeProjects: activeProjects.length,
    atRiskProjects: atRiskProjects.length,
    totalProjects: projects.length,
    totalBudget: projects.reduce((acc, p) => acc + p.budget, 0),
    totalSpent: projects.reduce((acc, p) => acc + p.spent, 0),
    averageProgress: Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length),
  }), [activeProjects, atRiskProjects])

  return {
    globalScore,
    kpis,
    priorityProjects: priorityProjectsList,
    recommendations,
    departmentBudgets,
    activeProjects,
    atRiskProjects,
    stats,
  }
}
