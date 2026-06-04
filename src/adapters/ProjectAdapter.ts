import type { IProjectPort } from '../ports/IProjectPort'
import { ProjectRepository } from '../repositories/ProjectRepository'

export class ProjectAdapter implements IProjectPort {
  async getAllProjects() {
    return ProjectRepository.findAll()
  }

  async getProjectById(id: string) {
    return ProjectRepository.findById(id)
  }

  async getProjectsByStatus(status: string) {
    return ProjectRepository.findByStatus(status)
  }

  async getProjectsByRiskLevel(level: string) {
    return ProjectRepository.findByRiskLevel(level)
  }
}
