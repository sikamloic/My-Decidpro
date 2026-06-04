import { projects } from '../data/zenData'

export class ProjectRepository {
  static findAll() {
    return projects
  }

  static findById(id: string) {
    return projects.find(p => p.id === id) || null
  }

  static findByStatus(status: string) {
    return projects.filter(p => p.status === status)
  }

  static findByRiskLevel(level: string) {
    return projects.filter(p => p.riskLevel === level)
  }

  static findByDepartment(deptId: string) {
    return projects.filter(p => p.departments.includes(deptId))
  }

  static getStats() {
    return {
      total: projects.length,
      active: projects.filter(p => p.status === 'en_cours').length,
      completed: projects.filter(p => p.status === 'termine').length,
      atRisk: projects.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length,
      averageProgress: Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length),
      totalBudget: projects.reduce((acc, p) => acc + p.budget, 0),
      totalSpent: projects.reduce((acc, p) => acc + p.spent, 0),
    }
  }
}
