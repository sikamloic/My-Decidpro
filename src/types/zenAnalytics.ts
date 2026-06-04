// ==========================================
// TYPES ZEN ANALYTICS - Business Intelligence
// ==========================================

export interface Department {
  id: string
  name: string
  shortName: string
  color: string
  manager: string
  headcount: number
  budget: number
  budgetUsed: number
  performance: number
  projectsCount: number
  description: string
}

export interface ProjectKPI {
  engagement: number
  conversion: number
  reach: number
  satisfaction: number
}

export interface ProjectRisk {
  type: 'delai' | 'budget' | 'technique' | 'ressources'
  severity: 'low' | 'medium' | 'high'
  description: string
}

export interface Project {
  id: string
  code: string
  name: string
  client: string
  description: string
  departments: string[]
  budget: number
  spent: number
  progress: number
  status: 'en_cours' | 'termine' | 'en_attente' | 'annule'
  priority: 'faible' | 'moyenne' | 'haute' | 'critique'
  startDate: string
  endDate: string
  kpi: ProjectKPI
  risks: ProjectRisk[]
  team: string[]
  deliverables: string[]
}

export interface KPICard {
  id: string
  label: string
  value: number
  unit: string
  change: number
  changeType: 'increase' | 'decrease' | 'neutral'
  target: number
  status: 'excellent' | 'good' | 'warning' | 'critical'
}

export interface KPIDashboard {
  globalScore: number
  scoreChange: number
  kpis: KPICard[]
}

export interface Insight {
  id: string
  type: 'risk' | 'trend' | 'anomaly' | 'opportunity' | 'alert'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  department?: string
  project?: string
  metric?: { label: string; value: number; unit: string }
  recommendation: string
  timestamp: string
  read: boolean
}

export interface Risk {
  id: string
  projectId?: string
  projectName?: string
  departmentId?: string
  departmentName?: string
  type: 'delai' | 'budget' | 'technique' | 'ressources' | 'qualite'
  severity: 'low' | 'medium' | 'high' | 'critical'
  probability: number
  impact: number
  description: string
  mitigation: string
  owner: string
  status: 'actif' | 'resolu' | 'monitoring'
  createdAt: string
  updatedAt: string
}

export interface ForecastChartPoint {
  month: string
  actual?: number | null
  projected?: number | null
}

export interface ForecastScenario {
  optimistic: { probability: number; delay?: number; description: string }
  realistic: { probability: number; delay?: number; description: string }
  pessimistic: { probability: number; delay?: number; description: string }
}

export interface Forecast {
  id: string
  type: 'budget' | 'performance' | 'risk' | 'growth'
  title: string
  description: string
  currentValue: number
  projectedValue: number
  change: number
  probability: number
  timeframe: string
  chart?: ForecastChartPoint[]
  scenarios?: ForecastScenario
}

export interface AIRecommendation {
  id: string
  category: 'strategy' | 'budget' | 'performance' | 'risk' | 'opportunity'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  impact: { metric: string; value: number; unit: string }
  confidence: number
  actions: string[]
  relatedProjects?: string[]
  relatedDepartments?: string[]
  timestamp: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  suggestions?: string[]
  chart?: unknown
}

export interface HeatmapCell {
  department: string
  metric: string
  value: number
  status: 'excellent' | 'good' | 'warning' | 'critical'
}

export interface MonthlyTrend {
  month: string
  projects: number
  revenue: number | null
  expenses: number | null
  performance: number | null
  projected?: { revenue: number; expenses: number; performance: number }
}
