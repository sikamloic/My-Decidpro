import { useState } from 'react'
import { Search, Plus, Receipt, TrendingUp, PieChart } from 'lucide-react'
import Badge from '../components/UI/Badge'
import { expenses, activities, departments } from '../data/mockData'
import type { Expense } from '../types'

const formatCFA = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(n)

const categoryLabels: Record<Expense['category'], string> = {
  personnel: 'Personnel',
  materiel: 'Matériel',
  services: 'Services',
  deplacement: 'Déplacement',
  autre: 'Autre',
}

const categoryColors: Record<Expense['category'], string> = {
  personnel: 'bg-purple-100 text-purple-700',
  materiel: 'bg-blue-100 text-blue-700',
  services: 'bg-indigo-100 text-indigo-700',
  deplacement: 'bg-amber-100 text-amber-700',
  autre: 'bg-slate-100 text-slate-600',
}

export default function Expenses() {
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('tous')
  const [categoryFilter, setCategoryFilter] = useState<string>('tous')
  const [statusFilter, setStatusFilter] = useState<string>('tous')
  const [showForm, setShowForm] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState<string>('')

  const filtered = expenses.filter((e) => {
    const matchSearch =
      e.description.toLowerCase().includes(search.toLowerCase()) ||
      e.activityTitle.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
    const matchDept = departmentFilter === 'tous' || e.department === departmentFilter
    const matchCat = categoryFilter === 'tous' || e.category === categoryFilter
    const matchStatus = statusFilter === 'tous' || e.status === statusFilter
    return matchSearch && matchDept && matchCat && matchStatus
  })

  const totalDepenses = expenses.filter((e) => e.status === 'valide').reduce((s, e) => s + e.amount, 0)
  const enAttente = expenses.filter((e) => e.status === 'en_attente').reduce((s, e) => s + e.amount, 0)

  const categoryTotals = expenses
    .filter((e) => e.status === 'valide')
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount
      return acc
    }, {} as Record<string, number>)

  const departmentTotals = expenses
    .filter((e) => e.status === 'valide')
    .reduce((acc, e) => {
      acc[e.department] = (acc[e.department] || 0) + e.amount
      return acc
    }, {} as Record<string, number>)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <Receipt className="w-4 h-4 text-indigo-500" />
            <p className="text-xs text-slate-500">Total dépenses validées</p>
          </div>
          <p className="text-2xl font-bold text-slate-800">{formatCFA(totalDepenses)}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-amber-500" />
            <p className="text-xs text-slate-500">En attente de validation</p>
          </div>
          <p className="text-2xl font-bold text-amber-600">{formatCFA(enAttente)}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-green-500" />
            <p className="text-xs text-slate-500">Nombre de dépenses</p>
          </div>
          <p className="text-2xl font-bold text-slate-800">{expenses.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une dépense..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Tous les départements</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Toutes catégories</option>
              <option value="personnel">Personnel</option>
              <option value="materiel">Matériel</option>
              <option value="services">Services</option>
              <option value="deplacement">Déplacement</option>
              <option value="autre">Autre</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              <option value="tous">Tous les statuts</option>
              <option value="valide">Validées</option>
              <option value="en_attente">En attente</option>
              <option value="rejete">Rejetées</option>
            </select>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nouvelle dépense</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Par catégorie</h3>
          <div className="space-y-3">
            {Object.entries(categoryTotals).map(([cat, amount]) => (
              <div key={cat} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[cat as Expense['category']]}`}>
                    {categoryLabels[cat as Expense['category']]}
                  </span>
                </div>
                <span className="font-semibold text-slate-700">{formatCFA(amount)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Par département</h3>
          <div className="space-y-3">
            {Object.entries(departmentTotals).map(([dept, amount]) => (
              <div key={dept} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{dept}</span>
                <span className="font-semibold text-slate-700">{formatCFA(amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Activité / Projet</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Département</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Catégorie</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Description</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Montant</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-sm">
                    Aucune dépense ne correspond aux critères.
                  </td>
                </tr>
              ) : (
                filtered.map((e) => (
                  <tr key={e.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(e.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{e.activityTitle}</p>
                      <p className="text-xs text-slate-400 mt-0.5">ID: {e.activityId}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-500 hidden md:table-cell">{e.department}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[e.category]}`}>
                        {categoryLabels[e.category]}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{e.description}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700">{formatCFA(e.amount)}</td>
                    <td className="py-3 px-4">
                      <Badge variant={e.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-slate-800 text-lg">Nouvelle dépense</h2>
                <p className="text-sm text-slate-500 mt-1">Renseignez les détails de la dépense</p>
              </div>
              <button onClick={() => setShowForm(false)} className="p-1 rounded-lg hover:bg-slate-100">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <h4 className="font-semibold text-indigo-800 text-sm mb-2">Comment renseigner une dépense ?</h4>
                <ol className="text-xs text-indigo-700 space-y-1 list-decimal list-inside">
                  <li><strong>Activité / Projet</strong> : Sélectionnez l'activité concernée (ex: "Déploiement ERP Finance")</li>
                  <li><strong>Département</strong> : Le département est automatiquement associé à l'activité</li>
                  <li><strong>Catégorie</strong> : Choisissez le type de dépense (Personnel, Matériel, Services, Déplacement, Autre)</li>
                  <li><strong>Montant</strong> : Entrez le montant en FCFA</li>
                  <li><strong>Description</strong> : Décrivez la dépense (ex: "Licence annuelle ERP")</li>
                  <li><strong>Justificatif</strong> : Ajoutez une référence (facture, bon de commande...)</li>
                </ol>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Activité / Projet <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedActivity}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                  required
                >
                  <option value="">Sélectionnez une activité...</option>
                  {activities.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} — {a.department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Catégorie <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white" required>
                    <option value="">Sélectionnez...</option>
                    <option value="personnel">Personnel</option>
                    <option value="materiel">Matériel</option>
                    <option value="services">Services</option>
                    <option value="deplacement">Déplacement</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Montant (FCFA) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 5000000"
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Décrivez la dépense..."
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Référence justificatif (optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: facture_001.pdf"
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 text-sm rounded-lg hover:bg-slate-200 transition-colors font-medium"
                >
                  Annuler
                </button>
                <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors font-medium">
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
