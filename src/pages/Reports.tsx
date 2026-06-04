import { useState } from 'react'
import { FileText, Download, Plus, Search, BarChart2, DollarSign, Activity, Users } from 'lucide-react'
import Badge from '../components/UI/Badge'
import { reports } from '../data/mockData'
import type { Report } from '../types'

const typeIcons: Record<Report['type'], React.ElementType> = {
  performance: BarChart2,
  financier: DollarSign,
  activites: Activity,
  ressources: Users,
}

const typeLabels: Record<Report['type'], string> = {
  performance: 'Performance',
  financier: 'Financier',
  activites: 'Activités',
  ressources: 'Ressources',
}

const typeColors: Record<Report['type'], string> = {
  performance: 'bg-indigo-50 text-indigo-600',
  financier: 'bg-green-50 text-green-600',
  activites: 'bg-blue-50 text-blue-600',
  ressources: 'bg-purple-50 text-purple-600',
}

export default function Reports() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('tous')
  const [statusFilter, setStatusFilter] = useState<string>('tous')

  const filtered = reports.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.createdBy.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'tous' || r.type === typeFilter
    const matchStatus = statusFilter === 'tous' || r.status === statusFilter
    return matchSearch && matchType && matchStatus
  })

  const stats = {
    total: reports.length,
    publie: reports.filter((r) => r.status === 'publie').length,
    brouillon: reports.filter((r) => r.status === 'brouillon').length,
    archive: reports.filter((r) => r.status === 'archive').length,
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'bg-slate-100 text-slate-700' },
          { label: 'Publiés', value: stats.publie, color: 'bg-green-100 text-green-700' },
          { label: 'Brouillons', value: stats.brouillon, color: 'bg-amber-100 text-amber-700' },
          { label: 'Archivés', value: stats.archive, color: 'bg-slate-100 text-slate-500' },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl px-4 py-3 ${s.color}`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs font-medium opacity-75">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un rapport..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Tous les types</option>
              <option value="performance">Performance</option>
              <option value="financier">Financier</option>
              <option value="activites">Activités</option>
              <option value="ressources">Ressources</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="publie">Publié</option>
              <option value="brouillon">Brouillon</option>
              <option value="archive">Archivé</option>
            </select>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nouveau rapport</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
            Aucun rapport ne correspond aux critères.
          </div>
        ) : (
          filtered.map((r) => {
            const Icon = typeIcons[r.type]
            return (
              <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-lg ${typeColors[r.type]} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant={r.status} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm leading-snug">{r.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{typeLabels[r.type]} · {r.period}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-indigo-600 font-bold text-xs">{r.createdBy.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
                    </div>
                    <span>{r.createdBy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{new Date(r.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    {r.status === 'publie' && (
                      <button className="p-1 rounded hover:bg-slate-100 transition-colors">
                        <Download className="w-3.5 h-3.5 text-slate-500" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-indigo-500" />
          <h2 className="font-semibold text-slate-800">Générer un rapport personnalisé</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Type de rapport</label>
            <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white">
              <option>Rapport de performance</option>
              <option>Bilan financier</option>
              <option>Suivi des activités</option>
              <option>Rapport RH</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Période</label>
            <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white">
              <option>Mois en cours</option>
              <option>Trimestre en cours</option>
              <option>Semestre en cours</option>
              <option>Année en cours</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Département</label>
            <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white">
              <option>Tous les départements</option>
              <option>Direction Générale</option>
              <option>Direction Financière</option>
              <option>Informatique</option>
              <option>Ressources Humaines</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors font-medium">
            Générer le rapport
          </button>
          <button className="px-4 py-2 bg-slate-100 text-slate-700 text-sm rounded-lg hover:bg-slate-200 transition-colors font-medium">
            Aperçu
          </button>
        </div>
      </div>
    </div>
  )
}
