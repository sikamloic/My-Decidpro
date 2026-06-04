import { useState } from 'react'
import { Search, Filter, Plus, ChevronDown, ChevronUp, X } from 'lucide-react'
import Badge from '../components/UI/Badge'
import ProgressBar from '../components/UI/ProgressBar'
import { activities as allActivities } from '../data/mockData'
import type { Activity } from '../types'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

type SortKey = 'title' | 'priority' | 'progress' | 'endDate'

export default function Activities() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('tous')
  const [priorityFilter, setPriorityFilter] = useState<string>('tous')
  const [sortKey, setSortKey] = useState<SortKey>('endDate')
  const [sortAsc, setSortAsc] = useState(true)
  const [selected, setSelected] = useState<Activity | null>(null)

  const priorityOrder: Record<string, number> = { haute: 0, moyenne: 1, faible: 2 }

  const filtered = allActivities
    .filter((a) => {
      const matchSearch =
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.department.toLowerCase().includes(search.toLowerCase()) ||
        a.responsible.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'tous' || a.status === statusFilter
      const matchPriority = priorityFilter === 'tous' || a.priority === priorityFilter
      return matchSearch && matchStatus && matchPriority
    })
    .sort((a, b) => {
      let cmp = 0
      if (sortKey === 'title') cmp = a.title.localeCompare(b.title)
      else if (sortKey === 'priority') cmp = priorityOrder[a.priority] - priorityOrder[b.priority]
      else if (sortKey === 'progress') cmp = a.progress - b.progress
      else if (sortKey === 'endDate') cmp = new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
      return sortAsc ? cmp : -cmp
    })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc)
    else { setSortKey(key); setSortAsc(true) }
  }

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col ? (
      sortAsc ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />
    ) : null

  const summaryStats = {
    total: allActivities.length,
    en_cours: allActivities.filter((a) => a.status === 'en_cours').length,
    termine: allActivities.filter((a) => a.status === 'termine').length,
    en_attente: allActivities.filter((a) => a.status === 'en_attente').length,
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: summaryStats.total, color: 'bg-slate-100 text-slate-700' },
          { label: 'En cours', value: summaryStats.en_cours, color: 'bg-blue-100 text-blue-700' },
          { label: 'Terminées', value: summaryStats.termine, color: 'bg-green-100 text-green-700' },
          { label: 'En attente', value: summaryStats.en_attente, color: 'bg-amber-100 text-amber-700' },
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
              placeholder="Rechercher une activité..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="en_cours">En cours</option>
              <option value="termine">Terminé</option>
              <option value="en_attente">En attente</option>
              <option value="annule">Annulé</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Toutes priorités</option>
              <option value="haute">Haute</option>
              <option value="moyenne">Moyenne</option>
              <option value="faible">Faible</option>
            </select>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nouvelle</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th
                  className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700"
                  onClick={() => handleSort('title')}
                >
                  Activité <SortIcon col="title" />
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                  Département
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Statut
                </th>
                <th
                  className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700"
                  onClick={() => handleSort('priority')}
                >
                  Priorité <SortIcon col="priority" />
                </th>
                <th
                  className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 hidden lg:table-cell"
                  onClick={() => handleSort('progress')}
                >
                  Avancement <SortIcon col="progress" />
                </th>
                <th
                  className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 hidden lg:table-cell"
                  onClick={() => handleSort('endDate')}
                >
                  Échéance <SortIcon col="endDate" />
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden xl:table-cell">
                  Budget
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-sm">
                    Aucune activité ne correspond aux critères de recherche.
                  </td>
                </tr>
              ) : (
                filtered.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => setSelected(a)}
                  >
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{a.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{a.responsible}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-500 hidden md:table-cell">{a.department}</td>
                    <td className="py-3 px-4">
                      <Badge variant={a.status} />
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={a.priority} />
                    </td>
                    <td className="py-3 px-4 min-w-36 hidden lg:table-cell">
                      <ProgressBar value={a.progress} />
                    </td>
                    <td className="py-3 px-4 text-slate-500 hidden lg:table-cell">
                      {new Date(a.endDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600 hidden xl:table-cell">
                      {formatCFA(a.budget)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-slate-500">{filtered.length} activité(s) affichée(s) sur {allActivities.length}</p>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-800 text-lg">{selected.title}</h2>
                <p className="text-sm text-slate-500 mt-1">{selected.department}</p>
              </div>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600">{selected.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Statut</p>
                  <Badge variant={selected.status} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Priorité</p>
                  <Badge variant={selected.priority} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Responsable</p>
                  <p className="text-sm font-medium text-slate-700">{selected.responsible}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Avancement</p>
                  <ProgressBar value={selected.progress} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Date début</p>
                  <p className="text-sm text-slate-700">{new Date(selected.startDate).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Échéance</p>
                  <p className="text-sm text-slate-700">{new Date(selected.endDate).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Budget</p>
                  <p className="text-sm font-medium text-slate-700">{formatCFA(selected.budget)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Dépenses</p>
                  <p className="text-sm font-medium text-indigo-600">{formatCFA(selected.spent)}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Consommation budgétaire</p>
                <ProgressBar value={Math.round((selected.spent / selected.budget) * 100)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
