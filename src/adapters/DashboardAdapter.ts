import type { IDashboardPort } from '../ports/IDashboardPort'
import { DashboardService } from '../services/DashboardService'

export class DashboardAdapter implements IDashboardPort {
  async getGlobalScore() {
    return DashboardService.getGlobalScore()
  }

  async getKPIs() {
    return DashboardService.getKPIs()
  }

  async getRecommendations() {
    return DashboardService.getRecommendations()
  }

  async getDepartmentBudgets() {
    return DashboardService.getDepartmentBudgets()
  }
}
