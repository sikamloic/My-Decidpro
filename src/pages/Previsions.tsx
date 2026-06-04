import { TrendingUp, Calendar, Target, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { forecasts, monthlyTrends } from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'

export default function Previsions() {
  const optimisticData = monthlyTrends.map(m => ({
    month: m.month,
    actual: m.performance,
    optimistic: m.projected?.performance ? m.projected.performance + 5 : null,
    realistic: m.projected?.performance || null,
    pessimistic: m.projected?.performance ? m.projected.performance - 8 : null
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Prévisions & Projections</h2>
          <p className="text-sm text-[#94a3b8]">Analyses prédictives et scénarios futurs</p>
        </div>
        <Badge variant="info" dot pulse />
      </div>

      {/* Forecast Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {forecasts.map((forecast) => (
          <div key={forecast.id} className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              {forecast.type === 'budget' && <TrendingUp className="w-4 h-4 text-emerald-400" />}
              {forecast.type === 'performance' && <Target className="w-4 h-4 text-blue-400" />}
              {forecast.type === 'risk' && <AlertCircle className="w-4 h-4 text-red-400" />}
              {forecast.type === 'growth' && <Calendar className="w-4 h-4 text-purple-400" />}
              <span className="text-xs text-[#94a3b8]">{forecast.title}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">{forecast.projectedValue}</span>
              <span className="text-xs text-[#64748b]">prévision</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-xs ${forecast.change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {forecast.change > 0 ? '+' : ''}{forecast.change}%
              </span>
              <span className="text-xs text-[#64748b]">{forecast.probability}% confiance</span>
            </div>
          </div>
        ))}
      </div>

      {/* Scenarios Chart */}
      <div className="chart-container">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Scénarios de Performance</h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-emerald-500" /> Optimiste</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-blue-500" /> Réaliste</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-red-500" /> Pessimiste</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={optimisticData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis domain={[0, 100]} stroke="#64748b" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(148,163,184,0.2)' }} />
            <Legend />
            <Line type="monotone" dataKey="actual" name="Réel" stroke="#8b5cf6" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="optimistic" name="Optimiste" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
            <Line type="monotone" dataKey="realistic" name="Réaliste" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="pessimistic" name="Pessimiste" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Forecasts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {forecasts.map((forecast) => (
          <div key={forecast.id} className="card-premium p-5">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-white">{forecast.title}</h4>
              <Badge variant={forecast.probability > 80 ? 'success' : forecast.probability > 60 ? 'warning' : 'info'} />
            </div>
            <p className="text-sm text-[#94a3b8] mb-4">{forecast.description}</p>
            
            {forecast.scenarios && (
              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-between p-2 bg-emerald-500/10 rounded border border-emerald-500/20">
                  <span className="text-xs text-emerald-400">Optimiste ({forecast.scenarios.optimistic.probability}%)</span>
                  <span className="text-xs text-white">{forecast.scenarios.optimistic.description}</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-500/10 rounded border border-blue-500/20">
                  <span className="text-xs text-blue-400">Réaliste ({forecast.scenarios.realistic.probability}%)</span>
                  <span className="text-xs text-white">{forecast.scenarios.realistic.description}</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-500/10 rounded border border-red-500/20">
                  <span className="text-xs text-red-400">Pessimiste ({forecast.scenarios.pessimistic.probability}%)</span>
                  <span className="text-xs text-white">{forecast.scenarios.pessimistic.description}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
