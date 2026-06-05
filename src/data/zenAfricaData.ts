import type { 
  Project, 
  Department, 
  KPIDashboard, 
  Insight, 
  Risk, 
  Forecast, 
  AIRecommendation,
  ChatMessage 
} from '../types/zenAnalytics'

// ==========================================
// DÉPARTEMENTS ZEN AFRICA
// ==========================================

export const departments: Department[] = [
  {
    id: 'dept-it',
    name: 'Informatique',
    shortName: 'IT',
    color: '#3b82f6',
    manager: 'SEFFI Peguy',
    headcount: 12,
    budget: 150000000,
    budgetUsed: 87500000,
    performance: 88,
    projectsCount: 6,
    description: 'Développement web, applications mobiles, infrastructure'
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
    performance: 92,
    projectsCount: 3,
    description: 'Recrutement, formation, gestion des talents'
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
    performance: 85,
    projectsCount: 2,
    description: 'Comptabilité, contrôle de gestion, trésorerie'
  },
  {
    id: 'dept-marketing',
    name: 'Marketing',
    shortName: 'MKT',
    color: '#f59e0b',
    manager: 'Djouatsa Jasmine',
    headcount: 10,
    budget: 120000000,
    budgetUsed: 96500000,
    performance: 90,
    projectsCount: 8,
    description: 'Campagnes digitales, stratégie, événementiel'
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
    performance: 87,
    projectsCount: 7,
    description: 'Design, branding, production visuelle'
  }
]

// ==========================================
// PROJETS ZEN AFRICA - RÉELS
// ==========================================

export const projects: Project[] = [
  {
    id: 'proj-mutsig-star',
    code: 'MUT-2025-001',
    name: 'Déploiement Mutzig Star',
    client: 'Boissons du Cameroun',
    description: 'Campagne digitale complète pour le lancement de Mutzig Star, incluant site web, application mobile et activation sociale',
    departments: ['dept-marketing', 'dept-it', 'dept-creation'],
    budget: 9000000,
    spent: 6500000,
    progress: 72,
    status: 'en_cours',
    priority: 'critique',
    startDate: '2025-01-15',
    endDate: '2025-06-30',
    kpi: {
      engagement: 85,
      conversion: 12.5,
      reach: 2500000,
      satisfaction: 4.2
    },
    risks: [
      { type: 'delai', severity: 'high', description: 'Retard sur le développement backend' },
      { type: 'budget', severity: 'medium', description: 'Dépassement budget publicitaire prévu' }
    ],
    team: ['Sylvie Mfoumou', 'Carlos Essomba', 'David Ndongo', '5 collaborateurs'],
    deliverables: ['Site web promotionnel', 'App mobile Android/iOS', 'Campagne social media', 'Vidéos promotionnelles']
  },
  {
    id: 'proj-heineken-fans',
    code: 'HEI-2025-002',
    name: 'Campagne Heineken Fans',
    client: 'Boissons du Cameroun',
    description: 'Plateforme communautaire pour les fans de Heineken avec programme de fidélité et événements exclusifs',
    departments: ['dept-marketing', 'dept-creation', 'dept-it'],
    budget: 7600000,
    spent: 5700000,
    progress: 65,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-02-01',
    endDate: '2025-07-15',
    kpi: {
      engagement: 92,
      conversion: 18.3,
      reach: 1800000,
      satisfaction: 4.5
    },
    risks: [
      { type: 'technique', severity: 'medium', description: 'Intégration API CRM complexe' }
    ],
    team: ['Sylvie Mfoumou', 'David Ndongo', 'Carlos Essomba', '4 collaborateurs'],
    deliverables: ['Plateforme web', 'App mobile', 'Système de fidélité', 'Kit événementiel']
  },
  {
    id: 'proj-pad',
    code: 'PAD-2025-003',
    name: 'Refonte Site Web Port Autonome de Douala',
    client: 'PAD (Port Autonome de Douala)',
    description: 'Refonte complète du site web institutionnel du Port Autonome de Douala avec espace client et services en ligne',
    departments: ['dept-it', 'dept-creation', 'dept-marketing'],
    budget: 9000000,
    spent: 4400000,
    progress: 40,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-03-01',
    endDate: '2025-09-30',
    kpi: {
      engagement: 45,
      conversion: 8.2,
      reach: 500000,
      satisfaction: 3.8
    },
    risks: [
      { type: 'technique', severity: 'high', description: 'Intégration systèmes legacy complexes' },
      { type: 'delai', severity: 'high', description: 'Phase d\'analyse plus longue que prévu' }
    ],
    team: ['Carlos Essomba', 'David Ndongo', '3 développeurs', '2 designers'],
    deliverables: ['Site web institutionnel', 'Espace client', 'Portail fournisseurs', 'Application mobile']
  },
  {
    id: 'proj-eneo',
    code: 'ENE-2025-004',
    name: 'Refonte Site Web ENEO',
    client: 'ENEO Cameroun',
    description: 'Modernisation du site web d\'ENEO avec focus sur l\'expérience utilisateur et les services en ligne',
    departments: ['dept-it', 'dept-creation'],
    budget: 9600000,
    spent: 2400000,
    progress: 25,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-04-01',
    endDate: '2025-10-31',
    kpi: {
      engagement: 30,
      conversion: 5.5,
      reach: 1200000,
      satisfaction: 4.0
    },
    risks: [
      { type: 'budget', severity: 'medium', description: 'Besoin de ressources additionnelles' }
    ],
    team: ['Carlos Essomba', 'David Ndongo', '4 développeurs'],
    deliverables: ['Site web corporate', 'Espace client', 'Module paiement en ligne', 'Chatbot support']
  },
  {
    id: 'proj-beaufort',
    code: 'BEA-2025-005',
    name: 'Projet Beaufort',
    client: 'Boissons du Cameroun',
    description: 'Campagne marketing digitale pour le lancement d\'un complexe immobilier haut standing',
    departments: ['dept-marketing', 'dept-creation'],
    budget: 5600000,
    spent: 4900000,
    progress: 88,
    status: 'en_cours',
    priority: 'moyenne',
    startDate: '2025-01-20',
    endDate: '2025-05-31',
    kpi: {
      engagement: 78,
      conversion: 15.2,
      reach: 850000,
      satisfaction: 4.3
    },
    risks: [],
    team: ['Sylvie Mfoumou', 'David Ndongo', '3 collaborateurs'],
    deliverables: ['Site web promotionnel', 'Vidéos 3D', 'Campagne Facebook/Instagram', 'Brochure digitale']
  },
  {
    id: 'proj-chill',
    code: 'CHI-2025-006',
    name: 'Projet Chill',
    client: 'Boissons du Cameroun',
    description: 'Stratégie digitale complète pour un nouveau concept de lounge urbain à Douala',
    departments: ['dept-marketing', 'dept-creation', 'dept-it'],
    budget: 4400000,
    spent: 3700000,
    progress: 95,
    status: 'termine',
    priority: 'moyenne',
    startDate: '2024-11-15',
    endDate: '2025-04-30',
    kpi: {
      engagement: 95,
      conversion: 22.8,
      reach: 620000,
      satisfaction: 4.7
    },
    risks: [],
    team: ['Sylvie Mfoumou', 'David Ndongo', 'Carlos Essomba', '2 collaborateurs'],
    deliverables: ['Identité visuelle', 'Site web', 'Réseaux sociaux', 'Système de réservation']
  },
  {
    id: 'proj-33-export',
    code: '33E-2025-007',
    name: 'Projet 33 Export',
    client: 'Boissons du Cameroun',
    description: 'Activation digitale pour la promotion de 33 Export avec focus sur les jeunes adultes',
    departments: ['dept-marketing', 'dept-creation'],
    budget: 6400000,
    spent: 5900000,
    progress: 92,
    status: 'termine',
    priority: 'haute',
    startDate: '2025-01-05',
    endDate: '2025-05-15',
    kpi: {
      engagement: 88,
      conversion: 14.6,
      reach: 2100000,
      satisfaction: 4.4
    },
    risks: [],
    team: ['Sylvie Mfoumou', 'David Ndongo', '4 collaborateurs'],
    deliverables: ['Campagne social media', 'Influenceurs', 'Activation terrain', 'Mini-site']
  },
  {
    id: 'proj-doppel',
    code: 'DOP-2025-008',
    name: 'Projet Doppel',
    client: 'Boissons du Cameroun',
    description: 'Développement d\'une application de mise en relation B2B pour le secteur agricole',
    departments: ['dept-it', 'dept-marketing'],
    budget: 9000000,
    spent: 3600000,
    progress: 28,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-03-15',
    endDate: '2025-12-31',
    kpi: {
      engagement: 35,
      conversion: 2.1,
      reach: 150000,
      satisfaction: 3.5
    },
    risks: [
      { type: 'technique', severity: 'high', description: 'Architecture complexe à grande échelle' },
      { type: 'delai', severity: 'medium', description: 'Phase MVP en retard' }
    ],
    team: ['Carlos Essomba', 'Sylvie Mfoumou', '6 développeurs', '2 designers'],
    deliverables: ['Application web', 'App mobile', 'Dashboard admin', 'API marketplace']
  },
  {
    id: 'proj-app-promo',
    code: 'APP-2025-009',
    name: 'App Mobile Promotionnelle',
    client: 'Boissons du Cameroun',
    description: 'Application mobile promotionnelle avec jeux, récompenses et programme de fidélité',
    departments: ['dept-it', 'dept-marketing', 'dept-creation'],
    budget: 8400000,
    spent: 3100000,
    progress: 37,
    status: 'en_cours',
    priority: 'critique',
    startDate: '2025-03-01',
    endDate: '2025-08-31',
    kpi: {
      engagement: 42,
      conversion: 6.8,
      reach: 350000,
      satisfaction: 4.1
    },
    risks: [
      { type: 'technique', severity: 'medium', description: 'Performance sur appareils anciens' }
    ],
    team: ['Carlos Essomba', 'Sylvie Mfoumou', 'David Ndongo', '5 développeurs'],
    deliverables: ['App Android', 'App iOS', 'Backend API', 'Dashboard analytics', 'Système de récompenses']
  },
  {
    id: 'proj-sabc',
    code: 'SAB-2025-010',
    name: 'Campagne Digitale SABC',
    client: 'SABC',
    description: 'Campagne digitale annuelle pour la Société Anonyme des Boissons du Cameroun',
    departments: ['dept-marketing', 'dept-creation'],
    budget: 9000000,
    spent: 5100000,
    progress: 57,
    status: 'en_cours',
    priority: 'haute',
    startDate: '2025-02-15',
    endDate: '2025-12-31',
    kpi: {
      engagement: 82,
      conversion: 11.3,
      reach: 4500000,
      satisfaction: 4.2
    },
    risks: [
      { type: 'budget', severity: 'medium', description: 'Coûts médias en augmentation' }
    ],
    team: ['Sylvie Mfoumou', 'David Ndongo', '6 collaborateurs'],
    deliverables: ['Stratégie digitale', 'Créations multiformats', 'Gestion community', 'Rapports mensuels']
  },
  {
    id: 'proj-rebranding',
    code: 'REB-2025-011',
    name: 'Rebranding Entreprise Partenaire',
    client: 'MTN Cameroun',
    description: 'Accompagnement complet du rebranding d\'un partenaire majeur du secteur télécoms',
    departments: ['dept-creation', 'dept-marketing', 'dept-it'],
    budget: 85000000,
    spent: 12000000,
    progress: 15,
    status: 'en_cours',
    priority: 'critique',
    startDate: '2025-04-01',
    endDate: '2025-11-30',
    kpi: {
      engagement: 20,
      conversion: 0,
      reach: 0,
      satisfaction: 0
    },
    risks: [
      { type: 'delai', severity: 'high', description: 'Validation longue du client' },
      { type: 'budget', severity: 'high', description: 'Scope étendu au-delà du contrat initial' }
    ],
    team: ['David Ndongo', 'Sylvie Mfoumou', 'Carlos Essomba', '8 collaborateurs'],
    deliverables: ['Nouvelle identité visuelle', 'Site web', 'Applications', 'Campagne de lancement', 'Kit interne']
  },
  {
    id: 'proj-event-platform',
    code: 'EVP-2025-012',
    name: 'Plateforme Événementielle',
    client: 'ZEN AFRICA (interne)',
    description: 'Développement d\'une plateforme interne de gestion d\'événements et RSVP',
    departments: ['dept-it', 'dept-rh'],
    budget: 18000000,
    spent: 9500000,
    progress: 53,
    status: 'en_cours',
    priority: 'moyenne',
    startDate: '2025-02-20',
    endDate: '2025-07-31',
    kpi: {
      engagement: 68,
      conversion: 45.2,
      reach: 500,
      satisfaction: 4.0
    },
    risks: [
      { type: 'delai', severity: 'low', description: 'Tests utilisateurs reportés' }
    ],
    team: ['Carlos Essomba', 'Marie-Claire Biya', '2 développeurs'],
    deliverables: ['Application web interne', 'Système RSVP', 'Dashboard reporting', 'Module invitations']
  }
]

// ==========================================
// KPI DASHBOARD
// ==========================================

export const kpiDashboard: KPIDashboard = {
  globalScore: 87,
  scoreChange: 4.2,
  kpis: [
    {
      id: 'kpi-performance',
      label: 'Performance Globale',
      value: 87,
      unit: '%',
      change: 4.2,
      changeType: 'increase',
      target: 90,
      status: 'good'
    },
    {
      id: 'kpi-growth',
      label: 'Taux de Croissance',
      value: 23,
      unit: '%',
      change: 8.5,
      changeType: 'increase',
      target: 20,
      status: 'excellent'
    },
    {
      id: 'kpi-productivity',
      label: 'Productivité',
      value: 92,
      unit: '%',
      change: 2.1,
      changeType: 'increase',
      target: 85,
      status: 'excellent'
    },
    {
      id: 'kpi-budget',
      label: 'Budget Consommé',
      value: 68,
      unit: '%',
      change: -5.3,
      changeType: 'decrease',
      target: 75,
      status: 'good'
    },
    {
      id: 'kpi-objectives',
      label: 'Objectifs Atteints',
      value: 78,
      unit: '%',
      change: 12.4,
      changeType: 'increase',
      target: 80,
      status: 'warning'
    },
    {
      id: 'kpi-critical',
      label: 'Activités Critiques',
      value: 4,
      unit: 'projets',
      change: 0,
      changeType: 'neutral',
      target: 3,
      status: 'warning'
    },
    {
      id: 'kpi-rendement',
      label: 'Rendement Départements',
      value: 88.4,
      unit: '%',
      change: 3.7,
      changeType: 'increase',
      target: 85,
      status: 'good'
    },
    {
      id: 'kpi-risks',
      label: 'Risques Détectés',
      value: 7,
      unit: 'risques',
      change: -2,
      changeType: 'decrease',
      target: 5,
      status: 'warning'
    }
  ]
}

// ==========================================
// INSIGHTS IA
// ==========================================

export const insights: Insight[] = [
  {
    id: 'ins-001',
    type: 'risk',
    priority: 'high',
    title: 'Risque de dépassement budgétaire',
    message: 'Le département Marketing a consommé 80% de son budget à 45% de l\'année. Un dépassement de 15% est projeté si la tendance continue.',
    department: 'dept-marketing',
    project: 'proj-sabc',
    metric: { label: 'Budget consommé', value: 80, unit: '%' },
    recommendation: 'Révision immédiate des campagnes en cours et négociation avec les fournisseurs médias.',
    timestamp: '2025-05-26T10:30:00',
    read: false
  },
  {
    id: 'ins-002',
    type: 'trend',
    priority: 'medium',
    title: 'Productivité RH en hausse',
    message: 'La productivité du service RH a augmenté de 18% sur les 3 derniers mois grâce à l\'automatisation des processus de recrutement.',
    department: 'dept-rh',
    metric: { label: 'Gain de productivité', value: 18, unit: '%' },
    recommendation: 'Étendre l\'automatisation aux autres départements.',
    timestamp: '2025-05-25T14:15:00',
    read: false
  },
  {
    id: 'ins-003',
    type: 'risk',
    priority: 'critical',
    title: 'Risque de retard élevé',
    message: 'Le projet Déploiement Mutzig Star présente un risque de retard de 78% avec une probabilité de dépassement de 12 jours.',
    project: 'proj-mutsig-star',
    metric: { label: 'Probabilité retard', value: 78, unit: '%' },
    recommendation: 'Mobiliser 2 développeurs additionnels et prioriser les fonctionnalités critiques.',
    timestamp: '2025-05-26T09:00:00',
    read: false
  },
  {
    id: 'ins-004',
    type: 'opportunity',
    priority: 'high',
    title: 'Opportunité d\'extension',
    message: 'Le projet Chill a dépassé tous les KPIs avec une satisfaction client de 4.7/5. Opportunité de proposition d\'extension de contrat.',
    project: 'proj-chill',
    metric: { label: 'Satisfaction client', value: 4.7, unit: '/5' },
    recommendation: 'Proposer un contrat de maintenance et d\'évolution à l\'issue du projet.',
    timestamp: '2025-05-24T16:30:00',
    read: false
  },
  {
    id: 'ins-005',
    type: 'anomaly',
    priority: 'medium',
    title: 'Anomalie détectée : Projet PAD',
    message: 'Le projet PAD montre une vélocité en baisse de 35% sur les 2 dernières semaines avec une augmentation des tickets de support.',
    project: 'proj-pad',
    metric: { label: 'Baisse vélocité', value: 35, unit: '%' },
    recommendation: 'Réunion technique d\'urgence et revue de l\'architecture.',
    timestamp: '2025-05-26T08:45:00',
    read: false
  },
  {
    id: 'ins-006',
    type: 'trend',
    priority: 'low',
    title: 'Engagement marketing fort',
    message: 'Le projet Heineken Fans montre une forte croissance d\'engagement de 34% par rapport au mois précédent.',
    project: 'proj-heineken-fans',
    metric: { label: 'Croissance engagement', value: 34, unit: '%' },
    recommendation: 'Capitaliser sur ce succès pour le projet Mutzig Star.',
    timestamp: '2025-05-23T11:00:00',
    read: true
  },
  {
    id: 'ins-007',
    type: 'alert',
    priority: 'high',
    title: 'Alerte ressources techniques',
    message: 'Le projet Doppel nécessite un renforcement des ressources techniques. 3 postes de développeurs sont ouverts depuis 6 semaines.',
    project: 'proj-doppel',
    metric: { label: 'Postes ouverts', value: 3, unit: 'postes' },
    recommendation: 'Recrutement accéléré ou outsourcing temporaire.',
    timestamp: '2025-05-25T10:00:00',
    read: false
  }
]

// ==========================================
// RISQUES
// ==========================================

export const risks: Risk[] = [
  {
    id: 'risk-001',
    projectId: 'proj-mutsig-star',
    projectName: 'Déploiement Mutzig Star',
    type: 'delai',
    severity: 'high',
    probability: 78,
    impact: 85,
    description: 'Retard sur le développement backend due à la complexité de l\'intégration API',
    mitigation: 'Mobilisation de 2 développeurs seniors, simplification des fonctionnalités non-critiques',
    owner: 'Carlos Essomba',
    status: 'actif',
    createdAt: '2025-04-15',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-002',
    projectId: 'proj-mutsig-star',
    projectName: 'Déploiement Mutzig Star',
    type: 'budget',
    severity: 'medium',
    probability: 65,
    impact: 60,
    description: 'Dépassement budgétaire prévu sur la publicité digitale',
    mitigation: 'Renégociation des contrats médias, optimisation des campagnes existantes',
    owner: 'Djouatsa Jasmine',
    status: 'actif',
    createdAt: '2025-05-10',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-003',
    projectId: 'proj-pad',
    projectName: 'Refonte Site Web Port Autonome de Douala',
    type: 'technique',
    severity: 'high',
    probability: 70,
    impact: 80,
    description: 'Intégration des systèmes legacy complexes du Port de Douala',
    mitigation: 'Audit technique approfondi, développement d\'API middleware',
    owner: 'Carlos Essomba',
    status: 'actif',
    createdAt: '2025-04-01',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-004',
    projectId: 'proj-doppel',
    projectName: 'Projet Doppel',
    type: 'technique',
    severity: 'high',
    probability: 60,
    impact: 75,
    description: 'Architecture complexe à grande échelle pour le B2B agricole',
    mitigation: 'Approche microservices, revue d\'architecture mensuelle',
    owner: 'Carlos Essomba',
    status: 'actif',
    createdAt: '2025-03-20',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-005',
    projectId: 'proj-doppel',
    projectName: 'Projet Doppel',
    type: 'delai',
    severity: 'medium',
    probability: 55,
    impact: 65,
    description: 'Phase MVP en retard de 2 semaines',
    mitigation: 'Re-priorisation des user stories, extension équipe de 2 développeurs',
    owner: 'Carlos Essomba',
    status: 'actif',
    createdAt: '2025-05-15',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-006',
    departmentId: 'dept-marketing',
    departmentName: 'Marketing',
    type: 'budget',
    severity: 'high',
    probability: 85,
    impact: 70,
    description: 'Dépassement budgétaire projeté de 15% sur l\'année',
    mitigation: 'Révision immédiate des campagnes, négociation fournisseurs médias',
    owner: 'Djouatsa Jasmine',
    status: 'actif',
    createdAt: '2025-05-20',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-007',
    projectId: 'proj-rebranding',
    projectName: 'Rebranding Entreprise Partenaire',
    type: 'delai',
    severity: 'high',
    probability: 80,
    impact: 90,
    description: 'Processus de validation client très long et itératif',
    mitigation: 'Mise en place de revues hebdomadaires, prototypage rapide',
    owner: 'David Ndongo',
    status: 'actif',
    createdAt: '2025-04-20',
    updatedAt: '2025-05-26'
  },
  {
    id: 'risk-008',
    projectId: 'proj-rebranding',
    projectName: 'Rebranding Entreprise Partenaire',
    type: 'budget',
    severity: 'high',
    probability: 75,
    impact: 85,
    description: 'Scope étendu au-delà du contrat initial sans ajustement tarifaire',
    mitigation: 'Renégociation contractuelle, documentation des demandes hors-scope',
    owner: 'Jean-Baptiste Nguemo',
    status: 'actif',
    createdAt: '2025-05-05',
    updatedAt: '2025-05-26'
  }
]

// ==========================================
// PRÉVISIONS
// ==========================================

export const forecasts: Forecast[] = [
  {
    id: 'fore-001',
    type: 'budget',
    title: 'Prévision Marketing',
    description: 'Les dépenses marketing du projet Heineken pourraient augmenter de 15% le mois prochain',
    currentValue: 28500000,
    projectedValue: 32775000,
    change: 15,
    probability: 78,
    timeframe: '30 jours',
    chart: [
      { month: 'Jan', actual: 8500000, projected: 8500000 },
      { month: 'Fév', actual: 9200000, projected: 9200000 },
      { month: 'Mar', actual: 10800000, projected: 10800000 },
      { month: 'Avr', actual: null, projected: 12500000 },
      { month: 'Mai', actual: null, projected: 14200000 },
      { month: 'Juin', actual: null, projected: 15800000 }
    ]
  },
  {
    id: 'fore-002',
    type: 'performance',
    title: 'Performance IT Projetée',
    description: 'Le taux de performance du département Informatique devrait atteindre 91% dans les 3 prochains mois',
    currentValue: 88,
    projectedValue: 91,
    change: 3.4,
    probability: 82,
    timeframe: '90 jours',
    chart: [
      { month: 'Mars', actual: 84, projected: 84 },
      { month: 'Avril', actual: 86, projected: 86 },
      { month: 'Mai', actual: 88, projected: 88 },
      { month: 'Juin', actual: null, projected: 89 },
      { month: 'Juillet', actual: null, projected: 90 },
      { month: 'Août', actual: null, projected: 91 }
    ]
  },
  {
    id: 'fore-003',
    type: 'risk',
    title: 'Risque Projet ENEO',
    description: 'Le projet ENEO présente un risque de retard élevé sur le prochain trimestre',
    currentValue: 25,
    projectedValue: 65,
    change: 160,
    probability: 70,
    timeframe: '90 jours',
    scenarios: {
      optimistic: { probability: 20, delay: 0, description: 'Aucun retard' },
      realistic: { probability: 50, delay: 15, description: 'Retard de 2 semaines' },
      pessimistic: { probability: 30, delay: 45, description: 'Retard de 6 semaines' }
    }
  },
  {
    id: 'fore-004',
    type: 'growth',
    title: 'Croissance Globale',
    description: 'Prévision de croissance globale de l\'entreprise sur 6 mois',
    currentValue: 23,
    projectedValue: 28,
    change: 21.7,
    probability: 75,
    timeframe: '180 jours',
    chart: [
      { month: 'Jan', actual: 18, projected: 18 },
      { month: 'Fév', actual: 19, projected: 19 },
      { month: 'Mar', actual: 21, projected: 21 },
      { month: 'Avr', actual: 23, projected: 23 },
      { month: 'Mai', actual: null, projected: 24 },
      { month: 'Juin', actual: null, projected: 25 },
      { month: 'Juil', actual: null, projected: 26 },
      { month: 'Août', actual: null, projected: 27 }
    ]
  }
]

// ==========================================
// RECOMMANDATIONS IA
// ==========================================

export const aiRecommendations: AIRecommendation[] = [
  {
    id: 'rec-001',
    category: 'strategy',
    priority: 'high',
    title: 'Optimisation des ressources IT',
    description: 'Basé sur l\'analyse des projets en cours, il est recommandé de redéployer 2 développeurs du projet ENEO vers le projet Mutzig Star pour réduire le risque de retard.',
    impact: { metric: 'Réduction risque retard', value: 45, unit: '%' },
    confidence: 87,
    actions: [
      'Réunion de coordination avec les chefs de projet',
      'Évaluation des compétences requises',
      'Plan de transition sur 1 semaine'
    ],
    relatedProjects: ['proj-mutsig-star', 'proj-eneo'],
    timestamp: '2025-05-26T10:00:00'
  },
  {
    id: 'rec-002',
    category: 'budget',
    priority: 'critical',
    title: 'Révision budgétaire Marketing',
    description: 'Le département Marketing approche du seuil critique de 85% de consommation budgétaire. Une révision immédiate est nécessaire pour éviter le dépassement.',
    impact: { metric: 'Économie potentielle', value: 12500000, unit: 'FCFA' },
    confidence: 92,
    actions: [
      'Audit des campagnes en cours',
      'Renégociation des contrats médias',
      'Priorisation des projets Q3-Q4'
    ],
    relatedProjects: ['proj-sabc', 'proj-heineken-fans'],
    timestamp: '2025-05-26T09:30:00'
  },
  {
    id: 'rec-003',
    category: 'performance',
    priority: 'medium',
    title: 'Amélioration processus RH',
    description: 'L\'analyse montre que l\'automatisation du recrutement a amélioré la productivité de 18%. Il est recommandé d\'étendre cette automatisation à d\'autres processus.',
    impact: { metric: 'Gain de productivité', value: 12, unit: '%' },
    confidence: 79,
    actions: [
      'Identification des processus automatisables',
      'Évaluation des outils existants',
      'Plan de déploiement sur 3 mois'
    ],
    relatedDepartments: ['dept-rh'],
    timestamp: '2025-05-25T14:00:00'
  },
  {
    id: 'rec-004',
    category: 'risk',
    priority: 'high',
    title: 'Plan de contingence PAD',
    description: 'Le projet PAD présente des signaux d\'alerte sur la vélocité. Un plan de contingence doit être activé pour garantir la livraison dans les délais.',
    impact: { metric: 'Réduction risque', value: 60, unit: '%' },
    confidence: 83,
    actions: [
      'Réunion d\'urgence technique',
      'Revue de l\'architecture',
      'Mobilisation ressources additionnelles'
    ],
    relatedProjects: ['proj-pad'],
    timestamp: '2025-05-26T08:30:00'
  },
  {
    id: 'rec-005',
    category: 'opportunity',
    priority: 'medium',
    title: 'Extension contrat Chill',
    description: 'Le projet Chill a dépassé tous les objectifs avec une satisfaction client exceptionnelle. Proposition d\'extension de contrat recommandée.',
    impact: { metric: 'Revenu potentiel', value: 8500000, unit: 'FCFA' },
    confidence: 88,
    actions: [
      'Préparation proposition commerciale',
      'Identification des extensions possibles',
      'Rendez-vous client dans 2 semaines'
    ],
    relatedProjects: ['proj-chill'],
    timestamp: '2025-05-24T16:00:00'
  }
]

// ==========================================
// MESSAGES CHAT IA
// ==========================================

export const chatMessages: ChatMessage[] = [
  {
    id: 'chat-001',
    role: 'assistant',
    content: 'Bonjour ! Je suis ZEN AI, votre assistant décisionnel. Comment puis-je vous aider aujourd\'hui ?',
    timestamp: '2025-05-26T08:00:00',
    suggestions: [
      'Quels sont les projets les plus risqués ?',
      'Quel département est le plus performant ?',
      'Analyse des tendances budgétaires',
      'Prévisions pour le prochain trimestre'
    ]
  }
]

// ==========================================
// DONNÉES TEMPS RÉEL (SIMULATION)
// ==========================================

export const realtimeMetrics = {
  activeUsers: 24,
  activeProjects: 8,
  completedTasksToday: 47,
  pendingAlerts: 7,
  serverUptime: 99.98,
  lastSync: '2025-05-26T14:54:00'
}

// ==========================================
// DONNÉES POUR GRAPHIQUES
// ==========================================

export const monthlyTrends = [
  { month: 'Jan', projects: 8, revenue: 45000000, expenses: 38000000, performance: 82 },
  { month: 'Fév', projects: 9, revenue: 52000000, expenses: 41000000, performance: 84 },
  { month: 'Mar', projects: 10, revenue: 48000000, expenses: 39500000, performance: 86 },
  { month: 'Avr', projects: 11, revenue: 61000000, expenses: 48500000, performance: 85 },
  { month: 'Mai', projects: 12, revenue: 58000000, expenses: 47500000, performance: 87 },
  { month: 'Juin', projects: 12, revenue: null, expenses: null, performance: null, projected: { revenue: 65000000, expenses: 52000000, performance: 89 } }
]

export const departmentHeatmap = [
  { department: 'IT', metric: 'Budget', value: 58, status: 'good' },
  { department: 'IT', metric: 'Performance', value: 88, status: 'good' },
  { department: 'IT', metric: 'Livraison', value: 72, status: 'warning' },
  { department: 'IT', metric: 'Satisfaction', value: 85, status: 'good' },
  { department: 'RH', metric: 'Budget', value: 63, status: 'good' },
  { department: 'RH', metric: 'Performance', value: 92, status: 'excellent' },
  { department: 'RH', metric: 'Livraison', value: 95, status: 'excellent' },
  { department: 'RH', metric: 'Satisfaction', value: 88, status: 'good' },
  { department: 'FIN', metric: 'Budget', value: 53, status: 'good' },
  { department: 'FIN', metric: 'Performance', value: 85, status: 'good' },
  { department: 'FIN', metric: 'Livraison', value: 90, status: 'excellent' },
  { department: 'FIN', metric: 'Satisfaction', value: 82, status: 'good' },
  { department: 'MKT', metric: 'Budget', value: 80, status: 'warning' },
  { department: 'MKT', metric: 'Performance', value: 90, status: 'excellent' },
  { department: 'MKT', metric: 'Livraison', value: 78, status: 'warning' },
  { department: 'MKT', metric: 'Satisfaction', value: 87, status: 'good' },
  { department: 'CRÉA', metric: 'Budget', value: 74, status: 'warning' },
  { department: 'CRÉA', metric: 'Performance', value: 87, status: 'good' },
  { department: 'CRÉA', metric: 'Livraison', value: 92, status: 'excellent' },
  { department: 'CRÉA', metric: 'Satisfaction', value: 90, status: 'excellent' }
]
