import { ProjectRepository } from '../repositories/ProjectRepository'
import { DepartmentRepository } from '../repositories/DepartmentRepository'

export class ProjectService {
  static getProjects() {
    return ProjectRepository.findAll()
  }

  static getProjectById(id: string) {
    return ProjectRepository.findById(id)
  }

  static getProjectsByRiskLevel(level: string) {
    return ProjectRepository.findByRiskLevel(level)
  }

  static getProjectsByDepartment(deptId: string) {
    return ProjectRepository.findByDepartment(deptId)
  }

  static getProjectStats() {
    return ProjectRepository.getStats()
  }

  static getPriorityProjects() {
    return ProjectRepository.findAll()
      .filter(p => p.status === 'en_cours' && (p.riskLevel === 'high' || p.riskLevel === 'critical'))
      .sort((a, b) => b.delayProbability - a.delayProbability)
      .slice(0, 3)
  }

  static getProjectsByStatus(status: string) {
    return ProjectRepository.findByStatus(status)
  }

  static getProjectsWithDepartmentInfo() {
    const projects = ProjectRepository.findAll()
    
    return projects.map(project => ({
      ...project,
      departmentDetails: project.departments.map(deptId => 
        DepartmentRepository.findById(deptId)
      ).filter(Boolean)
    }))
  }
}
