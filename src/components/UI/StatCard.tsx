import {
  Activity,
  CheckCircle,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  type LucideIcon
} from 'lucide-react'

interface KPI {
  id: string
  label: string
  value: number | string
  unit?: string
  change: number
  changeType: 'increase' | 'decrease' | 'neutral'
  icon: string
  color: string
}

const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  'check-circle': CheckCircle,
  'trending-up': TrendingUp,
  'alert-triangle': AlertTriangle,
}

const colorClasses: Record<string, { bg: string; icon: string; gradient: string }> = {
  blue: { 
    bg: 'bg-blue-500/15', 
    icon: 'text-blue-400',
    gradient: 'from-blue-500/20 to-blue-600/5'
  },
  green: { 
    bg: 'bg-emerald-500/15', 
    icon: 'text-emerald-400',
    gradient: 'from-emerald-500/20 to-emerald-600/5'
  },
  orange: { 
    bg: 'bg-amber-500/15', 
    icon: 'text-amber-400',
    gradient: 'from-amber-500/20 to-amber-600/5'
  },
  red: { 
    bg: 'bg-red-500/15', 
    icon: 'text-red-400',
    gradient: 'from-red-500/20 to-red-600/5'
  },
  cyan: { 
    bg: 'bg-cyan-500/15', 
    icon: 'text-cyan-400',
    gradient: 'from-cyan-500/20 to-cyan-600/5'
  },
  purple: { 
    bg: 'bg-purple-500/15', 
    icon: 'text-purple-400',
    gradient: 'from-purple-500/20 to-purple-600/5'
  },
}

export default function StatCard({ kpi }: { kpi: KPI }) {
  const Icon = iconMap[kpi.icon] ?? Activity
  const colors = colorClasses[kpi.color] ?? colorClasses.blue
  const isUp = kpi.changeType === 'increase'
  const isDown = kpi.changeType === 'decrease'

  return (
    <div className="card-premium p-5 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center border border-[rgba(148,163,184,0.15)]`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
        <span
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border ${
            isUp
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
              : isDown
              ? 'bg-red-500/15 text-red-400 border-red-500/30'
              : 'bg-slate-500/15 text-slate-400 border-slate-500/30'
          }`}
        >
          {isUp && <ArrowUpRight className="w-3 h-3" />}
          {isDown && <ArrowDownRight className="w-3 h-3" />}
          {!isUp && !isDown && <Minus className="w-3 h-3" />}
          {Math.abs(kpi.change)}%
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <p className="text-2xl font-bold text-white">{kpi.value}</p>
        {kpi.unit && <span className="text-sm text-[#64748b]">{kpi.unit}</span>}
      </div>
      <p className="text-sm text-[#94a3b8] mt-1">{kpi.label}</p>
    </div>
  )
}
