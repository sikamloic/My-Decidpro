import { useState } from 'react'
import { Outlet, useLocation, useParams } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import { projects } from '../../data/zenData'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Tableau de bord', subtitle: 'Vue globale de l\'entreprise' },
  '/projets': { title: 'Projets', subtitle: 'Suivi détaillé de tous les projets' },
  '/analyse': { title: 'Analyse & Prévisions', subtitle: 'KPI, statistiques et tendances' },
  '/risques': { title: 'Risques & Alertes', subtitle: 'Détection et suivi des anomalies' },
  '/administration': { title: 'Administration', subtitle: 'Utilisateurs et configuration' },
  '/simulation': { title: 'Simulation', subtitle: 'Scénarios et prévisions' },
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const params = useParams()

  // Handle project detail page
  let page = pageTitles[location.pathname]
  if (!page && location.pathname.startsWith('/projets/') && params.id) {
    const project = projects.find(p => p.id === params.id)
    if (project) {
      page = { title: project.name, subtitle: `Projet ${project.code}` }
    }
  }
  
  if (!page) {
    page = { title: 'My DecidPro', subtitle: 'Système d\'Aide à la Décision' }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--surface-secondary)]">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={page.title} subtitle={page.subtitle} />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
