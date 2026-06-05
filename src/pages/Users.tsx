import { useState } from 'react'
import { Users, UserPlus, Shield, Mail, X } from 'lucide-react'
import Badge from '../components/UI/Badge'

const initialUsers = [
  { id: 'u1', name: 'Brice Atchoukeu', email: 'b.atchoukeu@zenafrica.com', role: 'admin', department: 'Direction Générale', status: 'actif', lastLogin: '2025-05-26 14:30' },
  { id: 'u2', name: 'SEFFI Peguy', email: 's.peguy@zenafrica.com', role: 'manager', department: 'Informatique', status: 'actif', lastLogin: '2025-05-26 13:15' },
  { id: 'u3', name: 'Marie-Claire Biya', email: 'm.biya@zenafrica.com', role: 'manager', department: 'Ressources Humaines', status: 'actif', lastLogin: '2025-05-26 12:45' },
  { id: 'u4', name: 'Jean-Baptiste Nguemo', email: 'jb.nguemo@zenafrica.com', role: 'manager', department: 'Finance', status: 'actif', lastLogin: '2025-05-26 11:20' },
  { id: 'u5', name: 'Djouatsa Jasmine', email: 'd.jasmine@zenafrica.com', role: 'manager', department: 'Marketing', status: 'actif', lastLogin: '2025-05-26 10:55' },
  { id: 'u6', name: 'David Ndongo', email: 'd.ndongo@zenafrica.com', role: 'manager', department: 'Création Graphique', status: 'actif', lastLogin: '2025-05-26 09:30' },
  { id: 'u7', name: 'Sophie Mbarga', email: 's.mbarga@zenafrica.com', role: 'analyst', department: 'Finance', status: 'actif', lastLogin: '2025-05-25 16:20' },
  { id: 'u8', name: 'Robert Nkomo', email: 'r.nkomo@zenafrica.com', role: 'viewer', department: 'Informatique', status: 'inactif', lastLogin: '2025-05-20 09:15' },
  { id: 'u9', name: 'Maelys GWEND', email: 'm.gwend@zenafrica.com', role: 'Administrateur', department: 'IT', status: 'actif', lastLogin: '2025-06-04 08:00' }
]

export default function ZenUsers() {
  const [users, setUsers] = useState(initialUsers)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'manager', department: 'Informatique' })

  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      const user: any = {
        id: `u${users.length + 1}`,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        department: newUser.department,
        status: 'actif',
        lastLogin: new Date().toISOString().split('T')[0] + ' ' + new Date().toTimeString().split(' ')[0].substring(0, 5)
      }
      setUsers([...users, user])
      setNewUser({ name: '', email: '', role: 'manager', department: 'Informatique' })
      setShowAddModal(false)
    }
  }

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, status: u.status === 'actif' ? 'inactif' : 'actif' }
        : u
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Utilisateurs</h2>
          <p className="text-sm text-[#94a3b8]">Gestion des accès et profils</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-premium">
          <UserPlus className="w-4 h-4" />
          <span>Ajouter</span>
        </button>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="card-premium p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Ajouter un utilisateur</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#94a3b8] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#94a3b8] mb-2">Nom</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-4 py-2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg text-white placeholder-[#64748b] focus:outline-none focus:border-blue-500"
                  placeholder="Nom complet"
                />
              </div>
              <div>
                <label className="block text-sm text-[#94a3b8] mb-2">Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-4 py-2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg text-white placeholder-[#64748b] focus:outline-none focus:border-blue-500"
                  placeholder="email@zenafrica.com"
                />
              </div>
              <div>
                <label className="block text-sm text-[#94a3b8] mb-2">Rôle</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full px-4 py-2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="analyst">Analyst</option>
                  <option value="viewer">Viewer</option>
                  <option value="Administrateur">Administrateur</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#94a3b8] mb-2">Département</label>
                <select
                  value={newUser.department}
                  onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                  className="w-full px-4 py-2 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Direction Générale">Direction Générale</option>
                  <option value="Informatique">Informatique</option>
                  <option value="IT">IT</option>
                  <option value="Ressources Humaines">Ressources Humaines</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Création Graphique">Création Graphique</option>
                </select>
              </div>
              <button onClick={handleAddUser} className="btn-premium w-full">
                Ajouter l'utilisateur
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-[#94a3b8]">Total utilisateurs</span>
          </div>
          <p className="text-2xl font-bold text-white">{users.length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-[#94a3b8]">Actifs</span>
          </div>
          <p className="text-2xl font-bold text-white">{users.filter(u => u.status === 'actif').length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-red-400" />
            <span className="text-xs text-[#94a3b8]">Inactifs</span>
          </div>
          <p className="text-2xl font-bold text-white">{users.filter(u => u.status === 'inactif').length}</p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Mail className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-[#94a3b8]">Managers</span>
          </div>
          <p className="text-2xl font-bold text-white">{users.filter(u => u.role === 'manager').length}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="card-premium p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[rgba(148,163,184,0.05)] border-b border-[rgba(148,163,184,0.1)]">
              <tr>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase">Utilisateur</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase">Rôle</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase">Département</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase">Statut</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#94a3b8] uppercase">Dernière connexion</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-[rgba(148,163,184,0.05)] hover:bg-[rgba(148,163,184,0.05)] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-sm font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-white">{user.name}</p>
                        <p className="text-xs text-[#64748b]">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={user.role as 'admin' | 'manager' | 'analyst' | 'viewer'} />
                  </td>
                  <td className="py-3 px-4 text-[#94a3b8]">{user.department}</td>
                  <td className="py-3 px-4">
                    <button 
                      onClick={() => toggleUserStatus(user.id)}
                      className="cursor-pointer"
                    >
                      <Badge variant={user.status as 'actif' | 'inactif'} dot />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#64748b]">{user.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
