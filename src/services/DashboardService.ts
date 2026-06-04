import { ProjectRepository } from '../repositories/ProjectRepository'
import { DepartmentRepository } from '../repositories/DepartmentRepository'
import { aiRecommendations, globalKPIs, priorityProjects } from '../data/zenData'

export class DashboardService {
  static getGlobalScore() {
    return globalKPIs.globalScore
  }

  static getKPIs() {
    return {
      activeProjects: globalKPIs.activeProjects,
      performanceRate: globalKPIs.performanceRate,
      objectivesAchieved: globalKPIs.objectivesAchieved,
      criticalRisks: globalKPIs.criticalRisks,
      budgetConsumed: globalKPIs.budgetConsumed,
      scoreChange: globalKPIs.scoreChange
    }
  }

  static getPriorityProjects() {
    return priorityProjects
  }

  static getRecommendations() {
    return aiRecommendations
      .filter(r => r.priority === 'critical' || r.priority === 'high')
      .slice(0, 3)
  }

  static getDepartmentBudgets() {
    return DepartmentRepository.getBudgetStatus()
  }

  static getActiveProjects() {
    return ProjectRepository.findByStatus('en_cours')
  }

  static getAtRiskProjects() {
    return ProjectRepository.findAll()
      .filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical')
  }

  static getDashboardStats() {
    const projectStats = ProjectRepository.getStats()
    const departments = DepartmentRepository.findAll()
    
    return {
      ...projectStats,
      departmentCount: departments.length,
      averageDepartmentPerformance: DepartmentRepository.getAveragePerformance()
    }
  }
}
