import { useState } from 'react'
import { Users, Settings, Shield, Bell, Save, Mail, Globe } from 'lucide-react'
import { departments } from '../data/zenData'

const tabs = [
  { id: 'users', label: 'Utilisateurs', icon: Users },
  { id: 'departments', label: 'Départements', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

const users = [
  { id: 'u1', name: 'Brice Atchoukeu', email: 'b.atchoukeu@decidpro.cm', role: 'Directeur Général', department: 'DG', status: 'actif' },
  { id: 'u2', name: 'Jean-Baptiste Nguemo', email: 'jb.nguemo@decidpro.cm', role: 'Directeur Financier', department: 'FIN', status: 'actif' },
  { id: 'u3', name: 'Marie-Claire Biya', email: 'mc.biya@decidpro.cm', role: 'DRH', department: 'RH', status: 'actif' },
  { id: 'u4', name: 'SEFFI Peguy', email: 's.peguy@decidpro.cm', role: 'Responsable IT', department: 'IT', status: 'actif' },
  { id: 'u5', name: 'Djouatsa Jasmine', email: 'd.jasmine@decidpro.cm', role: 'Responsable Marketing', department: 'MKT', status: 'actif' },
  { id: 'u6', name: 'Maelys GWEND', email: 'm.gwend@decidpro.cm', role: 'Administrateur', department: 'IT', status: 'actif' },
]

export default function Administration() {
  const [activeTab, setActiveTab] = useState('users')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Administration</h2>
        <p className="text-sm text-[var(--text-muted)]">Utilisateurs, paramètres et configuration</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--gray-200)]">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--primary-500)] text-[var(--primary-600)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="card-modern p-6">
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Utilisateurs</h3>
              <button className="btn-primary">
                <Users className="w-4 h-4" />
                Ajouter un utilisateur
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--gray-200)]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Nom</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Rôle</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Département</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[var(--text-muted)]">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-[var(--gray-100)]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[var(--primary-100)] flex items-center justify-center text-sm font-medium text-[var(--primary-600)]">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-[var(--text-primary)]">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[var(--text-secondary)]">{user.email}</td>
                      <td className="py-3 px-4 text-sm text-[var(--text-secondary)]">{user.role}</td>
                      <td className="py-3 px-4">
                        <span className="badge-modern badge-blue">{user.department}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="badge-modern badge-green">{user.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Départements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {departments.map((dept) => (
                <div key={dept.id} className="card-modern p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: dept.color }}
                    >
                      {dept.shortName}
                    </span>
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)]">{dept.name}</h4>
                      <p className="text-xs text-[var(--text-muted)]">{dept.manager}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[var(--text-muted)]">Équipe</p>
                      <p className="font-medium text-[var(--text-primary)]">{dept.headcount} personnes</p>
                    </div>
                    <div>
                      <p className="text-[var(--text-muted)]">Budget</p>
                      <p className="font-medium text-[var(--text-primary)]">{Math.round(dept.budget / 1000000)}M FCFA</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Notifications</h3>
            <div className="space-y-3">
              {[
                { label: 'Alertes de risque', desc: 'Recevoir des notifications lorsqu\'un risque est détecté', checked: true },
                { label: 'Dépassement de budget', desc: 'Alertes lorsque les dépenses approchent du budget', checked: true },
                { label: 'Retards de projet', desc: 'Notifications pour les projets en retard', checked: true },
                { label: 'Recommandations IA', desc: 'Recevoir les recommandations automatiques', checked: false },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-[var(--gray-50)] rounded-lg">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{item.label}</p>
                    <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                    <div className="w-11 h-6 bg-[var(--gray-200)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary-500)]"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Paramètres généraux</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[var(--text-muted)] mb-2">Nom de l'entreprise</label>
                <input
                  type="text"
                  defaultValue="ZEN AFRICA"
                  className="input-modern"
                />
              </div>
              <div>
                <label className="block text-sm text-[var(--text-muted)] mb-2">Email de contact</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    defaultValue="contact@zenafrica.cm"
                    className="input-modern pl-10"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm text-[var(--text-muted)] mb-2">Langue par défaut</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                <select className="input-modern pl-10 w-full md:w-1/2">
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--gray-200)]">
              <button className="btn-primary">
                <Save className="w-4 h-4" />
                Enregistrer les modifications
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
