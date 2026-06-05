// ==========================================
// My DecidPro - Données Système d'Aide à la Décision
// ==========================================

// Départements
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
}

export const departments: Department[] = [
  {
    id: 'dept-it',
    name: 'Informatique',
    shortName: 'IT',
    color: '#0ea5e9',
    manager: 'Carlos Essomba',
    headcount: 12,
    budget: 150000000,
    budgetUsed: 87500000,
    performance: 88
  },
  {
    id: 'dept-marketing',
    name: 'Marketing',
    shortName: 'MKT',
    color: '#f59e0b',
    manager: 'Sylvie Mfoumou',
    headcount: 10,
    budget: 120000000,
    budgetUsed: 96500000,
    performance: 90
  },
  {
    id: 'dept-rh',
    name: 'Ressources Humaines',
    shortName: 'RH',
    color: '#8b5cf6',
    manager: 'Marie-Claire Biya',
    headcount: 5,
    budget: 45000000,
    budgetUsed: 28500000,
    performance: 92
  },
  {
    id: 'dept-finance',
    name: 'Finance',
    shortName: 'FIN',
    color: '#10b981',
    manager: 'Jean-Baptiste Nguemo',
    headcount: 8,
    budget: 80000000,
    budgetUsed: 42000000,
    performance: 85
  },
  {
    id: 'dept-creation',
    name: 'Création Graphique',
    shortName: 'CRÉA',
    color: '#ec4899',
    manager: 'David Ndongo',
    headcount: 7,
    budget: 65000000,
    budgetUsed: 48000000,
    performance: 87
  }
]

// Projets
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
  priority: 'critique' | 'haute' | 'moyenne' | 'faible'
  startDate: string
  endDate: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  delayProbability: number
  kpis: {
    engagement: number
    conversion: number
    reach: number
    satisfaction: number
  }
  team: string[]
  deliverables: string[]
  risks: string[]
}

export const projects: Project[] = [
  {
    id: 'proj-mutsig-star',
    code: 'MUT-2025-001',
    name: 'Déploiement Mutzig Star',
    client: 'Boissons du Cameroun',
    description: 'Campagne digitale complète pour le lancement de Mutzig Star',
    departments: ['dept-marketing', 'dept-it', 'dept-creation'],
    budget: 9000000,
    spent: 6500000,
    progress: 72,
    status: 'en_cours',
    priority: 'critique',
    startDate: '2025-01-15',
    endDate: '2025-06-30',
    riskLevel: 'high',
    delayProbability: 78,
    kpis: { engagement: 85, conversion: 12.5, reach: 2500000, satisfaction: 4.2 },
    team: ['Djouatsa Jasmine', 'SEFFI Peguy', 'David Ndongo'],
    deliverables: ['Site web promotionnel', 'App mobile', 'Campagne social media'],
    risks: ['Retard développement backend', 'Dépassement budget publicitaire']
  },
  {
    id: 'proj-heineken-fans',
    code: 'HEI-2025-002',
    name: 'Campagne Heineken Fans',
    client: 'Boissons du Cameroun',
    description: 'Plateforme communautaire pour les fans de Heineken',
    departments: ['dept-marketing', 'dept-creation', 'dept-it'],
    budget: 7600000,
    spent: 5700000,
    progress: 65,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-02-01',
    endDate: '2025-07-15',
    riskLevel: 'medium',
    delayProbability: 45,
    kpis: { engagement: 92, conversion: 18.3, reach: 1800000, satisfaction: 4.5 },
    team: ['Djouatsa Jasmine', 'David Ndongo', 'SEFFI Peguy'],
    deliverables: ['Plateforme web', 'App mobile', 'Système fidélité'],
    risks: ['Intégration API CRM complexe']
  },
  {
    id: 'proj-pad',
    code: 'PAD-2025-003',
    name: 'Refonte Site Web Port Autonome de Douala',
    client: 'Port Autonome de Douala',
    description: 'Refonte complète du site web institutionnel',
    departments: ['dept-it', 'dept-creation', 'dept-marketing'],
    budget: 9000000,
    spent: 4400000,
    progress: 40,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-03-01',
    endDate: '2025-09-30',
    riskLevel: 'high',
    delayProbability: 70,
    kpis: { engagement: 45, conversion: 8.2, reach: 500000, satisfaction: 3.8 },
    team: ['SEFFI Peguy', 'David Ndongo'],
    deliverables: ['Site web institutionnel', 'Espace client', 'Portail fournisseurs'],
    risks: ['Intégration systèmes legacy', 'Phase analyse prolongée']
  },
  {
    id: 'proj-eneo',
    code: 'ENE-2025-004',
    name: 'Refonte Site Web ENEO',
    client: 'ENEO Cameroun',
    description: 'Modernisation du site web d\'ENEO',
    departments: ['dept-it', 'dept-creation'],
    budget: 9600000,
    spent: 2400000,
    progress: 25,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-04-01',
    endDate: '2025-10-31',
    riskLevel: 'medium',
    delayProbability: 55,
    kpis: { engagement: 30, conversion: 5.5, reach: 1200000, satisfaction: 4.0 },
    team: ['SEFFI Peguy', 'David Ndongo'],
    deliverables: ['Site web corporate', 'Espace client', 'Module paiement'],
    risks: ['Besoin ressources additionnelles']
  },
  {
    id: 'proj-beaufort',
    code: 'BEA-2025-005',
    name: 'Projet Beaufort',
    client: 'Boissons du Cameroun',
    description: 'Campagne marketing digitale immobilier haut standing',
    departments: ['dept-marketing', 'dept-creation'],
    budget: 5600000,
    spent: 4900000,
    progress: 88,
    status: 'en_cours',
    priority: 'moyenne',
    startDate: '2025-01-20',
    endDate: '2025-05-31',
    riskLevel: 'low',
    delayProbability: 15,
    kpis: { engagement: 78, conversion: 15.2, reach: 850000, satisfaction: 4.3 },
    team: ['Sylvie Mfoumou', 'David Ndongo'],
    deliverables: ['Site web promotionnel', 'Vidéos 3D', 'Campagne digitale'],
    risks: []
  },
  {
    id: 'proj-chill',
    code: 'CHI-2025-006',
    name: 'Projet Chill',
    client: 'Boissons du Cameroun',
    description: 'Stratégie digitale complète pour lounge urbain',
    departments: ['dept-marketing', 'dept-creation', 'dept-it'],
    budget: 4400000,
    spent: 3700000,
    progress: 95,
    status: 'termine',
    priority: 'moyenne',
    startDate: '2024-11-15',
    endDate: '2025-04-30',
    riskLevel: 'low',
    delayProbability: 0,
    kpis: { engagement: 95, conversion: 22.8, reach: 620000, satisfaction: 4.7 },
    team: ['Djouatsa Jasmine', 'David Ndongo', 'SEFFI Peguy'],
    deliverables: ['Identité visuelle', 'Site web', 'Réseaux sociaux'],
    risks: []
  },
  {
    id: 'proj-33-export',
    code: '33E-2025-007',
    name: 'Projet 33 Export',
    client: 'Boissons du Cameroun',
    description: 'Activation digitale pour 33 Export',
    departments: ['dept-marketing', 'dept-creation'],
    budget: 6400000,
    spent: 5900000,
    progress: 92,
    status: 'termine',
    priority: 'haute',
    startDate: '2025-01-05',
    endDate: '2025-05-15',
    riskLevel: 'low',
    delayProbability: 0,
    kpis: { engagement: 88, conversion: 14.6, reach: 2100000, satisfaction: 4.4 },
    team: ['Sylvie Mfoumou', 'David Ndongo'],
    deliverables: ['Campagne social media', 'Activation terrain', 'Mini-site'],
    risks: []
  },
  {
    id: 'proj-doppel',
    code: 'DOP-2025-008',
    name: 'Projet Doppel',
    client: 'Boissons du Cameroun',
    description: 'Application B2B pour le secteur agricole',
    departments: ['dept-it', 'dept-marketing'],
    budget: 9000000,
    spent: 3600000,
    progress: 28,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-03-15',
    endDate: '2025-12-31',
    riskLevel: 'high',
    delayProbability: 60,
    kpis: { engagement: 35, conversion: 2.1, reach: 150000, satisfaction: 3.5 },
    team: ['SEFFI Peguy', 'Djouatsa Jasmine'],
    deliverables: ['Application web', 'App mobile', 'Dashboard admin'],
    risks: ['Architecture complexe', 'Phase MVP en retard']
  }
]

// KPIs globaux
export const globalKPIs = {
  globalScore: 87,
  scoreChange: 4.2,
  activeProjects: projects.filter(p => p.status === 'en_cours').length,
  performanceRate: Math.round(departments.reduce((acc, d) => acc + d.performance, 0) / departments.length),
  objectivesAchieved: 78,
  criticalRisks: 3,
  budgetConsumed: Math.round((departments.reduce((acc, d) => acc + d.budgetUsed, 0) / departments.reduce((acc, d) => acc + d.budget, 0)) * 100)
}

// Projets prioritaires (nécessitant attention immédiate)
export const priorityProjects = projects
  .filter(p => p.status === 'en_cours' && (p.riskLevel === 'high' || p.riskLevel === 'critical'))
  .sort((a, b) => b.delayProbability - a.delayProbability)
  .slice(0, 3)

// Recommandations IA
export interface Recommendation {
  id: string
  title: string
  description: string
  impact: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  actions: string[]
  relatedProjects?: string[]
  estimatedBenefit: string
}

export const aiRecommendations: Recommendation[] = [
  {
    id: 'rec-001',
    title: 'Réallocation ressources IT',
    description: 'Redéployer 2 développeurs du projet ENEO vers Mutzig Star',
    impact: 'Réduction risque retard de 45%',
    priority: 'critical',
    actions: ['Coordination chefs de projet', 'Évaluation compétences', 'Plan transition'],
    relatedProjects: ['proj-mutsig-star', 'proj-eneo'],
    estimatedBenefit: 'Retard réduit de 12 jours'
  },
  {
    id: 'rec-002',
    title: 'Révision budgétaire Marketing',
    description: 'Le Marketing approche du seuil critique de 85% de consommation',
    impact: 'Économie potentielle 12.5M FCFA',
    priority: 'critical',
    actions: ['Audit campagnes en cours', 'Renégociation contrats médias', 'Priorisation projets Q3-Q4'],
    relatedProjects: ['proj-heineken-fans', 'proj-sabc'],
    estimatedBenefit: 'Économie 12.5M FCFA'
  },
  {
    id: 'rec-003',
    title: 'Plan de contingence PAD',
    description: 'Le projet PAD présente des signaux d\'alerte sur la vélocité',
    impact: 'Réduction risque de 60%',
    priority: 'high',
    actions: ['Réunion technique d\'urgence', 'Revue architecture', 'Mobilisation ressources additionnelles'],
    relatedProjects: ['proj-pad'],
    estimatedBenefit: 'Retard limité à 1 semaine'
  }
]

// Prévisions
export interface Forecast {
  period: string
  months: number
  revenue: number
  expenses: number
  performance: number
  projects: number
  risks: number
}

export const forecasts: Forecast[] = [
  { period: '3 mois', months: 3, revenue: 185000000, expenses: 142000000, performance: 89, projects: 10, risks: 4 },
  { period: '6 mois', months: 6, revenue: 380000000, expenses: 295000000, performance: 91, projects: 12, risks: 5 },
  { period: '12 mois', months: 12, revenue: 780000000, expenses: 610000000, performance: 93, projects: 15, risks: 6 }
]

// Évolution mensuelle
export const monthlyTrends = [
  { month: 'Jan', performance: 82, projects: 8, budget: 45000000, expenses: 38000000 },
  { month: 'Fév', performance: 84, projects: 9, budget: 52000000, expenses: 41000000 },
  { month: 'Mar', performance: 86, projects: 10, budget: 48000000, expenses: 39500000 },
  { month: 'Avr', performance: 85, projects: 11, budget: 61000000, expenses: 48500000 },
  { month: 'Mai', performance: 87, projects: 12, budget: 58000000, expenses: 47500000 },
  { month: 'Juin', performance: null, projects: 12, budget: null, expenses: null }
]

// Scénarios de simulation
export interface SimulationScenario {
  id: string
  name: string
  description: string
  variables: {
    budgetChange?: number
    resourceChange?: number
    deadlineChange?: number
  }
  impacts: {
    revenue: number
    performance: number
    risk: number
    delay: number
  }
}

export const simulationScenarios: SimulationScenario[] = [
  {
    id: 'sim-001',
    name: 'Augmentation budget Marketing 20%',
    description: 'Impact sur les revenus si on augmente le budget Marketing',
    variables: { budgetChange: 20 },
    impacts: { revenue: 15, performance: 5, risk: -2, delay: -5 }
  },
  {
    id: 'sim-002',
    name: 'Redéploiement 2 développeurs ENEO → Mutzig',
    description: 'Impact du transfert de ressources entre projets',
    variables: { resourceChange: -2 },
    impacts: { revenue: 8, performance: 12, risk: -15, delay: -12 }
  },
  {
    id: 'sim-003',
    name: 'Extension deadline PAD de 2 semaines',
    description: 'Impact d\'une extension de délai sur la qualité',
    variables: { deadlineChange: 14 },
    impacts: { revenue: -3, performance: 8, risk: -20, delay: -14 }
  }
]
