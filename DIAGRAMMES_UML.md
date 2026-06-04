# Diagrammes UML - Système d'Aide à la Décision (SAD)

## 1. Diagramme de Cas d'Utilisation

```mermaid
graph TB
    subgraph "Système SAD - ZEN Decision"
        UC1[Consulter Tableau de Bord]
        UC2[Consulter Projets]
        UC3[Voir Détail Projet]
        UC4[Filtrer Projets]
        UC5[Consulter Analyses & Prévisions]
        UC6[Changer Période Prévisions]
        UC7[Consulter Risques & Alertes]
        UC8[Gérer Utilisateurs]
        UC9[Gérer Départements]
        UC10[Configurer Notifications]
        UC11[Simuler Scénarios]
        UC12[Discuter avec Assistant IA]
        UC13[Générer Recommandations]
        UC14[Exporter Rapports]
    end

    DG[Directeur Général] --> UC1
    DG --> UC2
    DG --> UC3
    DG --> UC4
    DG --> UC5
    DG --> UC6
    DG --> UC7
    DG --> UC11
    DG --> UC12
    DG --> UC13
    DG --> UC14

    DRH[DRH] --> UC2
    DRH --> UC3
    DRH --> UC5
    DRH --> UC7
    DRH --> UC8
    DRH --> UC9

    DCF[Directeur Financier] --> UC1
    DCF --> UC2
    DCF --> UC3
    DCF --> UC5
    DCF --> UC7
    DCF --> UC11
    DCF --> UC14

    ChefProjet[Chef de Projet] --> UC2
    ChefProjet --> UC3
    ChefProjet --> UC5
    ChefProjet --> UC7
    ChefProjet --> UC12

    Admin[Administrateur] --> UC8
    Admin --> UC9
    Admin --> UC10

    IA[Assistant IA] -.->|Génère| UC13
    Système[Système] -.->|Alerte| UC7
```

---

## 2. Diagramme de Classes

```mermaid
classDiagram
    class Project {
        +String id
        +String code
        +String name
        +String client
        +String description
        +Date startDate
        +Date endDate
        +String status
        +Number budget
        +Number spent
        +Number progress
        +String riskLevel
        +Number delayProbability
        +String[] departments
        +String[] team
        +String[] deliverables
        +String[] risks
        +KPIs kpis
        +getBudgetUtilization() Number
        +getDaysRemaining() Number
        +isAtRisk() Boolean
    }

    class Department {
        +String id
        +String name
        +String shortName
        +String manager
        +String description
        +String color
        +Number headcount
        +Number budget
        +Number budgetUsed
        +Number performance
        +getBudgetUtilization() Number
    }

    class KPIs {
        +Number engagement
        +Number conversion
        +Number reach
        +Number satisfaction
        +Number efficiency
    }

    class Forecast {
        +String period
        +Number months
        +Number performance
        +Number revenue
        +Number projects
        +Number risks
    }

    class AIRecommendation {
        +String id
        +String type
        +String priority
        +String title
        +String description
        +String action
        +String estimatedBenefit
        +String[] relatedProjects
        +String[] relatedDepartments
        +apply() void
    }

    class SimulationScenario {
        +String id
        +String name
        +String description
        +SimulationImpacts impacts
        +simulate() SimulationResult
    }

    class SimulationImpacts {
        +Number revenue
        +Number performance
        +Number risk
        +Number delay
    }

    class User {
        +String id
        +String name
        +String email
        +String role
        +String department
        +String status
        +Boolean canAccess(module)
        +getPermissions() String[]
    }

    class Dashboard {
        +Number globalScore
        +KPIs[] kpis
        +Project[] priorityProjects
        +AIRecommendation[] recommendations
        +Department[] departmentBudgets
        +refresh() void
        +export() Report
    }

    class AIAssistant {
        +Message[] messages
        +sendMessage(text) void
        +generateResponse(input) String
        +getSuggestions() String[]
    }

    class Message {
        +String id
        +String role
        +String content
        +Date timestamp
        +String[] suggestions
    }

    Project "1" --> "1" KPIs : possède
    Project "*" --> "*" Department : implique
    AIRecommendation "*" --> "*" Project : concerne
    AIRecommendation "*" --> "*" Department : concerne
    Dashboard "1" --> "*" Project : affiche
    Dashboard "1" --> "*" AIRecommendation : affiche
    Dashboard "1" --> "*" Department : surveille
    AIAssistant "1" --> "*" Message : contient
    User "*" --> "1" Department : appartient
    SimulationScenario "1" --> "1" SimulationImpacts : produit
    Forecast "*" --> "*" Department : prédit
```

---

## 3. Diagrammes de Séquence

### 3.1 Consultation du Tableau de Bord

```mermaid
sequenceDiagram
    actor DG as Directeur Général
    participant UI as Interface
    participant Dashboard as Dashboard Service
    participant Data as Data Store

    DG->>UI: Accéder au Dashboard
    UI->>Dashboard: fetchDashboardData()
    Dashboard->>Data: getGlobalScore()
    Data-->>Dashboard: score: 87%
    Dashboard->>Data: getKPIs()
    Data-->>Dashboard: kpis[]
    Dashboard->>Data: getPriorityProjects()
    Data-->>Dashboard: projects[] (risqués)
    Dashboard->>Data: getAIRecommendations()
    Data-->>Dashboard: recommendations[]
    Dashboard->>Data: getDepartmentBudgets()
    Data-->>Dashboard: budgets[]
    Dashboard-->>UI: dashboardData
    UI-->>DG: Afficher vue d'ensemble

    DG->>UI: Cliquer recommandation
    UI->>UI: expandDetails()
    UI-->>DG: Afficher détails action
```

### 3.2 Simulation de Scénario

```mermaid
sequenceDiagram
    actor DCF as Directeur Financier
    participant UI as Interface Simulation
    participant Sim as Simulation Engine
    participant Data as Données Projets

    DCF->>UI: Sélectionner scénario
    UI->>Sim: runSimulation(scenarioId, params)
    Sim->>Data: getProjectsBudgets()
    Data-->>Sim: budgets[]
    Sim->>Data: getCurrentPerformance()
    Data-->>Sim: performance: 87%
    Sim->>Sim: calculateImpacts()
    Note over Sim: +20% budget → +5% perf<br/>+2 ressources → -3 jours délai
    Sim-->>UI: simulationResults
    UI-->>DCF: Afficher impacts visuels
    
    DCF->>UI: Modifier paramètres
    UI->>Sim: recalculate(customParams)
    Sim-->>UI: updatedResults
    UI-->>DCF: Mettre à jour résultats
```

### 3.3 Assistant IA - Recommandation

```mermaid
sequenceDiagram
    actor User as Utilisateur
    participant Chat as Chat Panel
    participant AI as AI Engine
    participant Data as Project Data

    User->>Chat: Ouvrir assistant
    Chat-->>User: Afficher suggestions

    User->>Chat: "Quels projets à risque ?"
    Chat->>AI: processQuery(query)
    AI->>Data: getProjects()
    Data-->>AI: projects[]
    AI->>AI: filterRiskyProjects()
    AI->>AI: generateResponse()
    AI-->>Chat: response + suggestions
    Chat-->>User: Afficher réponse

    User->>Chat: "Quelles actions ?"
    Chat->>AI: processQuery(query)
    AI->>Data: getRecommendations()
    Data-->>AI: recommendations[]
    AI->>AI: prioritizeActions()
    AI-->>Chat: actions list
    Chat-->>User: Afficher recommandations
```

### 3.4 Détail Projet (Vue 360°)

```mermaid
sequenceDiagram
    actor Chef as Chef de Projet
    participant UI as Project Detail
    participant Service as Project Service
    participant DB as Database

    Chef->>UI: Cliquer projet "Campagne Éco..."
    UI->>Service: getProjectDetails(id)
    Service->>DB: fetchProject(id)
    DB-->>Service: project data
    Service->>DB: getDepartments(project.deptIds)
    DB-->>Service: departments[]
    Service->>DB: getRecommendations(project.id)
    DB-->>Service: recommendations[]
    Service->>DB: getTeamMembers(project.id)
    DB-->>Service: team[]
    Service-->>UI: projectDetails
    UI-->>Chef: Afficher vue 360°

    Chef->>UI: Voir KPIs radar
    UI->>UI: renderRadarChart()
    UI-->>Chef: Graphique performance

    Chef->>UI: Retour liste
    UI-->>Chef: Navigation projets
```

### 3.5 Gestion des Risques

```mermaid
sequenceDiagram
    actor DG as Directeur
    participant UI as Risques & Alertes
    participant Engine as Risk Engine
    participant Data as Données

    DG->>UI: Accéder Risques & Alertes
    UI->>Engine: analyzeRisks()
    Engine->>Data: getAllProjects()
    Data-->>Engine: projects[]
    Engine->>Engine: calculateRiskScores()
    Engine->>Engine: sortByPriority()
    Engine-->>UI: riskMatrix
    UI-->>DG: Afficher matrice risques

    DG->>UI: Filtrer risques critiques
    UI->>UI: filterByLevel('critical')
    UI-->>DG: Liste projets critiques

    DG->>UI: Voir recommandation atténuation
    UI->>Data: getRiskRecommendations()
    Data-->>UI: recommendations[]
    UI-->>DG: Afficher actions proposées
```

---

## Résumé des Acteurs

| Acteur | Rôle | Accès Principal |
|--------|------|-----------------|
| **Directeur Général** | Vision stratégique globale | Dashboard, Simulation, Tous modules |
| **DRH** | Gestion ressources humaines | Projets RH, Administration, Équipes |
| **DCF** | Contrôle financier | Budgets, Prévisions, Simulation |
| **Chef de Projet** | Suivi opérationnel | Projets, Risques, Assistant IA |
| **Administrateur** | Configuration système | Administration, Paramètres |
| **Assistant IA** | Support intelligent | Recommandations, Analyses |

## Modules Fonctionnels

```
┌─────────────────────────────────────────────────────────┐
│                    SAD - ZEN Decision                    │
├─────────────────────────────────────────────────────────┤
│  Dashboard  │  Projets  │  Analyse  │  Risques  │ Admin │
│  ─────────  │  ───────  │  ───────  │  ───────  │ ───── │
│  • Score    │  • Liste  │  • KPIs   │  • Matrix │ • Users│
│  • KPIs     │  • Filtres│  • Charts │  • Alerts │ • Depts│
│  • Priority │  • Détail │  • Forecast│  • Actions│ • Config│
│  • AI Rec   │  360°     │  3/6/12 mois│           │       │
│  • Budget   │           │           │           │       │
├─────────────────────────────────────────────────────────┤
│              Assistant IA (Flottant)                    │
│         • Chat • Recommandations • Simulation           │
└─────────────────────────────────────────────────────────┘
```
