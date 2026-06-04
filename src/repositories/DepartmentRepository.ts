import { departments } from '../data/zenData'

export class DepartmentRepository {
  static findAll() {
    return departments
  }

  static findById(id: string) {
    return departments.find(d => d.id === id) || null
  }

  static getBudgetStatus() {
    return departments.map(dept => ({
      ...dept,
      utilization: Math.round((dept.budgetUsed / dept.budget) * 100),
      status: dept.budgetUsed > dept.budget ? 'exceeded' : dept.budgetUsed > dept.budget * 0.9 ? 'warning' : 'ok'
    }))
  }

  static getAveragePerformance() {
    return Math.round(departments.reduce((acc, d) => acc + d.performance, 0) / departments.length)
  }
}
