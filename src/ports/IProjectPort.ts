export interface IProjectPort {
  getAllProjects(): Promise<any[]>
  getProjectById(id: string): Promise<any | null>
  getProjectsByStatus(status: string): Promise<any[]>
  getProjectsByRiskLevel(level: string): Promise<any[]>
}
