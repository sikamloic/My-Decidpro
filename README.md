# SAD — Système d'Aide à la Décision

Projet académique de Licence Professionnelle MASI (Management des Systèmes d'Information). Système d'aide à la décision pour le pilotage des activités d'entreprise, conçu pour le contexte camerounais et africain.

## Contexte

Dans un environnement économique marqué par la transformation numérique, les entreprises sont confrontées à des défis majeurs en matière de gestion et de pilotage des activités. Les données sont souvent réparties entre différents supports (Excel, rapports papier, applications non centralisées), entraînant des problèmes de suivi, une faible visibilité sur les performances et des retards dans la prise de décision.

Ce SAD permet de centraliser, analyser et exploiter efficacement les données de l'entreprise pour améliorer le pilotage des activités et la qualité de la prise de décision.

## Fonctionnalités

- **Dashboard** : Vue d'ensemble avec KPIs, graphiques d'évolution et alertes de délais
- **Activités** : Suivi et pilotage des activités en cours avec filtres et détails
- **Rapports** : Génération et consultation des rapports analytiques (performance, financier, activités, ressources)
- **Départements** : Gestion et performance par département avec vue radar
- **Utilisateurs** : Gestion des accès et des profils utilisateurs
- **Paramètres** : Configuration du système (entreprise, notifications, sécurité, apparence)

## Stack Technique

- **Frontend** : React 19 + TypeScript
- **Build Tool** : Vite 8
- **Styling** : TailwindCSS v4 (configuration via CSS)
- **Routing** : React Router v7
- **Charts** : Recharts
- **Icons** : Lucide React
- **Dates** : date-fns

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Règles du Projet

Voir le fichier [REGLES_PROJET.md](./REGLES_PROJET.md) pour les règles strictes à respecter :
- Interdiction des classes Tailwind `max-w-*`
- Respect du principe SOLID
- Mobile First
- Responsivité

## Structure du Projet

```
src/
├── components/
│   ├── Layout/       # Sidebar, Header, Layout principal
│   └── UI/           # Composants réutilisables (StatCard, Badge, ProgressBar)
├── pages/            # Pages de l'application
├── data/             # Données mockées
├── types/            # Types TypeScript
└── main.tsx          # Point d'entrée
```

## Auteurs

Projet tutoré de fin de parcours — Licence Professionnelle MASI
