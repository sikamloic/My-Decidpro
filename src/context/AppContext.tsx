import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import { ProjectService } from '../services/ProjectService'
import { DashboardService } from '../services/DashboardService'

interface AppContextType {
  projects: ReturnType<typeof ProjectService.getProjects>
  projectStats: ReturnType<typeof ProjectService.getProjectStats>
  priorityProjects: ReturnType<typeof ProjectService.getPriorityProjects>
  globalScore: number
  kpis: ReturnType<typeof DashboardService.getKPIs>
  recommendations: ReturnType<typeof DashboardService.getRecommendations>
  departmentBudgets: ReturnType<typeof DashboardService.getDepartmentBudgets>
  refreshData: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const projects = ProjectService.getProjects()
  const projectStats = ProjectService.getProjectStats()
  const priorityProjects = ProjectService.getPriorityProjects()
  const globalScore = DashboardService.getGlobalScore()
  const kpis = DashboardService.getKPIs()
  const recommendations = DashboardService.getRecommendations()
  const departmentBudgets = DashboardService.getDepartmentBudgets()

  const refreshData = () => {
    // Dans une vraie app, cela rechargerait les données depuis l'API
    window.location.reload()
  }

  return (
    <AppContext.Provider
      value={{
        projects,
        projectStats,
        priorityProjects,
        globalScore,
        kpis,
        recommendations,
        departmentBudgets,
        refreshData
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
