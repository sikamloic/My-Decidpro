import { useState, useMemo } from 'react'
import { projects } from '../data/zenData'

export interface ProjectFilters {
  status?: 'all' | 'active' | 'completed' | 'at-risk'
  department?: string
  riskLevel?: 'all' | 'low' | 'medium' | 'high' | 'critical'
}

export function useProjects() {
  const [filters, setFilters] = useState<ProjectFilters>({ status: 'all' })

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      if (filters.status === 'active' && project.status !== 'en_cours') return false
      if (filters.status === 'completed' && project.status !== 'termine') return false
      if (filters.status === 'at-risk' && project.riskLevel !== 'high' && project.riskLevel !== 'critical') return false
      if (filters.department && !project.departments.includes(filters.department)) return false
      if (filters.riskLevel && filters.riskLevel !== 'all' && project.riskLevel !== filters.riskLevel) return false
      return true
    })
  }, [filters])

  const stats = useMemo(() => ({
    total: projects.length,
    active: projects.filter(p => p.status === 'en_cours').length,
    completed: projects.filter(p => p.status === 'termine').length,
    atRisk: projects.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length,
    averageProgress: Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length),
    totalBudget: projects.reduce((acc, p) => acc + p.budget, 0),
    totalSpent: projects.reduce((acc, p) => acc + p.spent, 0),
  }), [])

  const getProjectById = (id: string) => projects.find(p => p.id === id)

  const getProjectsByDepartment = (deptId: string) => 
    projects.filter(p => p.departments.includes(deptId))

  const getProjectsByRiskLevel = (level: string) =>
    projects.filter(p => p.riskLevel === level)

  return {
    projects,
    filteredProjects,
    filters,
    setFilters,
    stats,
    getProjectById,
    getProjectsByDepartment,
    getProjectsByRiskLevel,
  }
}
