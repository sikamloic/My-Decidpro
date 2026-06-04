import { useState, useCallback } from 'react'
import { projects, departments, aiRecommendations, forecasts, globalKPIs } from '../data/zenData'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  suggestions?: string[]
  timestamp: Date
}

export function useAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Bonjour ! Je suis votre assistant IA pour la prise de décision. Comment puis-je vous aider aujourd\'hui ?',
      suggestions: [
        'Quels projets sont à risque ?',
        'Quelles sont les recommandations prioritaires ?',
        'Analyse les prévisions à 6 mois',
        'Compare les performances par département'
      ],
      timestamp: new Date()
    }
  ])
  const [isTyping, setIsTyping] = useState(false)

  const generateResponse = useCallback((input: string): string => {
    const lowerInput = input.toLowerCase()

    if (lowerInput.includes('risque') || lowerInput.includes('à risque')) {
      const atRisk = projects.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical')
      return `Il y a ${atRisk.length} projets à risque :\n\n${atRisk.map(p => `- ${p.name} (${p.delayProbability}% probabilité de retard)`).join('\n')}\n\nRecommandation : Priorisez la réunion de revue avec les équipes de ces projets.`
    }

    if (lowerInput.includes('recommandation') || lowerInput.includes('priorité')) {
      const critical = aiRecommendations.filter(r => r.priority === 'critical' || r.priority === 'high')
      return `Voici les recommandations prioritaires :\n\n${critical.slice(0, 3).map(r => `• ${r.title}: ${r.description}`).join('\n\n')}\n\nBénéfice estimé : ${critical.reduce((acc, r) => acc + parseInt(r.estimatedBenefit) || 0, 0)}% d'amélioration`
    }

    if (lowerInput.includes('prévision') || lowerInput.includes('forecast')) {
      const forecast6 = forecasts.find(f => f.months === 6)
      return `Prévisions à 6 mois :\n\n• Performance : ${forecast6?.performance}%\n• Revenus : ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(forecast6?.revenue || 0)}\n• Projets actifs : ${forecast6?.projects}\n• Risques identifiés : ${forecast6?.risks}\n\nTendance positive si les recommandations sont appliquées.`
    }

    if (lowerInput.includes('département') || lowerInput.includes('performance')) {
      return `Performance par département :\n\n${departments.map(d => `• ${d.name}: ${d.performance}% (${d.headcount} personnes)`).join('\n')}\n\nLe département IT a la meilleure performance.`
    }

    if (lowerInput.includes('budget')) {
      const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0)
      const totalSpent = projects.reduce((acc, p) => acc + p.spent, 0)
      return `Budget global :\n\n• Alloué : ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(totalBudget)}\n• Consommé : ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(totalSpent)}\n• Restant : ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(totalBudget - totalSpent)}\n\nTaux d'utilisation : ${Math.round((totalSpent / totalBudget) * 100)}%`
    }

    return `Je comprends votre question sur "${input}". Voici ce que je peux vous dire :\n\n• Projets actifs : ${projects.filter(p => p.status === 'en_cours').length}\n• Performance globale : ${globalKPIs.globalScore}%\n• Recommandations en attente : ${aiRecommendations.length}\n\nVoulez-vous plus de détails sur un sujet particulier ?`
  }, [])

  const sendMessage = useCallback((content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    setTimeout(() => {
      const response = generateResponse(content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        suggestions: [
          'Quels projets sont à risque ?',
          'Quelles sont les recommandations prioritaires ?',
          'Analyse les prévisions à 6 mois'
        ],
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }, [generateResponse])

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: 'Bonjour ! Je suis votre assistant IA pour la prise de décision. Comment puis-je vous aider aujourd\'hui ?',
        suggestions: [
          'Quels projets sont à risque ?',
          'Quelles sont les recommandations prioritaires ?',
          'Analyse les prévisions à 6 mois',
          'Compare les performances par département'
        ],
        timestamp: new Date()
      }
    ])
  }, [])

  return {
    messages,
    isTyping,
    sendMessage,
    clearMessages,
  }
}
