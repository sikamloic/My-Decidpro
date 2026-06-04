type BadgeVariant = 
  | 'en_cours' | 'termine' | 'en_attente' | 'annule' 
  | 'haute' | 'moyenne' | 'faible' 
  | 'publie' | 'brouillon' | 'archive' 
  | 'admin' | 'manager' | 'analyst' | 'viewer' 
  | 'actif' | 'inactif' 
  | 'valide' | 'rejete'
  | 'critique' | 'excellent' | 'warning' | 'success' | 'info'

const variantStyles: Record<BadgeVariant, string> = {
  // Status - Premium style
  en_cours: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  termine: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  en_attente: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  annule: 'bg-red-500/15 text-red-400 border border-red-500/30',
  
  // Priority
  haute: 'bg-red-500/15 text-red-400 border border-red-500/30',
  moyenne: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  faible: 'bg-slate-500/15 text-slate-400 border border-slate-500/30',
  
  // Report status
  publie: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  brouillon: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  archive: 'bg-slate-500/15 text-slate-400 border border-slate-500/30',
  
  // Roles
  admin: 'bg-purple-500/15 text-purple-400 border border-purple-500/30',
  manager: 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/30',
  analyst: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  viewer: 'bg-slate-500/15 text-slate-400 border border-slate-500/30',
  
  // User status
  actif: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  inactif: 'bg-slate-500/15 text-slate-400 border border-slate-500/30',
  
  // Expense status
  valide: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  rejete: 'bg-red-500/15 text-red-400 border border-red-500/30',
  
  // Performance
  critique: 'bg-red-500/15 text-red-400 border border-red-500/30',
  excellent: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  warning: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  info: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
}

const variantLabels: Record<BadgeVariant, string> = {
  en_cours: 'En cours',
  termine: 'Terminé',
  en_attente: 'En attente',
  annule: 'Annulé',
  haute: 'Haute',
  moyenne: 'Moyenne',
  faible: 'Faible',
  publie: 'Publié',
  brouillon: 'Brouillon',
  archive: 'Archivé',
  admin: 'Admin',
  manager: 'Manager',
  analyst: 'Analyste',
  viewer: 'Lecteur',
  actif: 'Actif',
  inactif: 'Inactif',
  valide: 'Validée',
  rejete: 'Rejetée',
  critique: 'Critique',
  excellent: 'Excellent',
  warning: 'Attention',
  success: 'Succès',
  info: 'Info',
}

interface BadgeProps {
  variant: BadgeVariant
  className?: string
  dot?: boolean
  pulse?: boolean
}

export default function Badge({ variant, className = '', dot = false, pulse = false }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${pulse ? 'animate-pulse' : ''} ${
          variant.includes('red') ? 'bg-red-400' :
          variant.includes('amber') ? 'bg-amber-400' :
          variant.includes('emerald') || variant.includes('green') ? 'bg-emerald-400' :
          variant.includes('blue') ? 'bg-blue-400' :
          'bg-slate-400'
        }`} />
      )}
      {variantLabels[variant]}
    </span>
  )
}
