import { Settings, Bell, Shield, Palette, Save } from 'lucide-react'
import { useState } from 'react'

export default function ZenSettings() {
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    { id: 'general', label: 'Général', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'appearance', label: 'Apparence', icon: Palette },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Paramètres</h2>
        <p className="text-sm text-[#94a3b8]">Configuration du système</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                  : 'text-[#94a3b8] hover:bg-[rgba(148,163,184,0.1)] hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 card-premium p-6">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Paramètres Généraux</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-2">Nom de l'entreprise</label>
                  <input 
                    type="text" 
                    defaultValue="ZEN AFRICA" 
                    className="w-full bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-2">Email de contact</label>
                  <input 
                    type="email" 
                    defaultValue="contact@zenafrica.cm" 
                    className="w-full bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#94a3b8] mb-2">Langue par défaut</label>
                <select className="w-full md:w-1/2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50">
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div className="pt-4 border-t border-[rgba(148,163,184,0.1)]">
                <button className="btn-premium">
                  <Save className="w-4 h-4" />
                  <span>Enregistrer les modifications</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Notifications</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Alertes de risque', desc: 'Recevoir des notifications lorsqu\'un risque est détecté', checked: true },
                  { label: 'Dépassement de budget', desc: 'Alertes lorsque les dépenses approchent du budget', checked: true },
                  { label: 'Retards de projet', desc: 'Notifications pour les projets en retard', checked: true },
                  { label: 'Insights IA', desc: 'Recevoir les recommandations automatiques', checked: false },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-[rgba(148,163,184,0.05)] rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-[#64748b]">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                      <div className="w-11 h-6 bg-[rgba(148,163,184,0.2)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Sécurité</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-2">Mot de passe actuel</label>
                  <input type="password" className="w-full md:w-1/2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-2">Nouveau mot de passe</label>
                  <input type="password" className="w-full md:w-1/2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50" />
                </div>
                <div>
                  <label className="block text-sm text-[#94a3b8] mb-2">Confirmation</label>
                  <input type="password" className="w-full md:w-1/2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500/50" />
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(148,163,184,0.1)]">
                <button className="btn-premium">
                  <Save className="w-4 h-4" />
                  <span>Changer le mot de passe</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Apparence</h3>
              
              <div>
                <label className="block text-sm text-[#94a3b8] mb-3">Thème</label>
                <div className="flex gap-3">
                  <button className="flex-1 p-4 bg-blue-500/20 border-2 border-blue-500 rounded-lg text-center">
                    <Palette className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                    <span className="text-sm text-white">Sombre</span>
                  </button>
                  <button className="flex-1 p-4 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg text-center opacity-50 cursor-not-allowed">
                    <Palette className="w-6 h-6 text-[#64748b] mx-auto mb-2" />
                    <span className="text-sm text-[#64748b]">Clair</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
