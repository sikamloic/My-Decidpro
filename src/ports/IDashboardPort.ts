export interface IDashboardPort {
  getGlobalScore(): Promise<number>
  getKPIs(): Promise<any>
  getRecommendations(): Promise<any[]>
  getDepartmentBudgets(): Promise<any[]>
}
