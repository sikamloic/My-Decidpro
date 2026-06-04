export interface KPI {
  id: string
  label: string
  value: number | string
  unit?: string
  change: number
  changeType: 'increase' | 'decrease' | 'neutral'
  icon: string
  color: string
}

export interface Activity {
  id: string
  title: string
  department: string
  responsible: string
  status: 'en_cours' | 'termine' | 'en_attente' | 'annule'
  priority: 'haute' | 'moyenne' | 'faible'
  startDate: string
  endDate: string
  progress: number
  budget: number
  spent: number
  description: string
}

export interface Department {
  id: string
  name: string
  manager: string
  headcount: number
  budget: number
  activitiesCount: number
}

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'analyst' | 'viewer'
  department: string
  avatar?: string
  lastLogin: string
  status: 'actif' | 'inactif'
}

export interface Report {
  id: string
  title: string
  type: 'performance' | 'financier' | 'activites' | 'ressources'
  createdBy: string
  createdAt: string
  period: string
  status: 'brouillon' | 'publie' | 'archive'
}

export interface MonthlyData {
  month: string
  activites: number
  terminees: number
  budget: number
  depenses: number
}

export interface DepartmentPerformance {
  department: string
  performance: number
  activites: number
  budget: number
}

export interface Notification {
  id: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  time: string
  read: boolean
}

export interface Expense {
  id: string
  activityId: string
  activityTitle: string
  department: string
  amount: number
  category: 'personnel' | 'materiel' | 'services' | 'deplacement' | 'autre'
  date: string
  description: string
  createdBy: string
  status: 'en_attente' | 'valide' | 'rejete'
  receipt?: string
}
