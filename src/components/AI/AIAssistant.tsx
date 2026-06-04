import { useState, useRef, useEffect } from 'react'
import { Bot, Send, X, ChevronRight, Sparkles } from 'lucide-react'
import { projects, departments, aiRecommendations, priorityProjects, forecasts } from '../../data/zenData'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  suggestions?: string[]
}

const initialMessage: Message = {
  id: 'welcome',
  role: 'assistant',
  content: 'Bonjour ! Je suis ZEN AI, votre assistant décisionnel. Je peux vous aider à analyser vos projets, identifier les risques et générer des recommandations stratégiques.',
  suggestions: [
    'Quel est le projet le plus risqué ?',
    'Quel département est le plus performant ?',
    'Quels projets risquent un retard ?',
    'Quelles sont les prévisions ?'
  ]
}

const generateResponse = (question: string): string => {
  const q = question.toLowerCase()
  
  if (q.includes('risqué') || q.includes('risque') || q.includes('danger')) {
    const mostRisky = priorityProjects[0]
    return `Le projet le plus risqué actuellement est **${mostRisky.name}** avec une probabilité de retard de **${mostRisky.delayProbability}%**.\n\nRisques identifiés :\n${mostRisky.risks.map(r => `• ${r}`).join('\n')}\n\n**Recommandation :** ${aiRecommendations.find(r => r.relatedProjects?.includes(mostRisky.id))?.title || 'Surveillance renforcée requise'}`
  }
  
  if (q.includes('performant') || q.includes('meilleur') || q.includes('département')) {
    const bestDept = departments.reduce((best, current) => current.performance > best.performance ? current : best)
    return `Le département le plus performant est **${bestDept.name}** avec un score de **${bestDept.performance}%**.\n\nPoints forts :\n• Budget maîtrisé : ${Math.round((bestDept.budgetUsed / bestDept.budget) * 100)}% consommé\n• Équipe de ${bestDept.headcount} personnes\n• Géré par ${bestDept.manager}`
  }
  
  if (q.includes('retard') || q.includes('délai') || q.includes('en retard')) {
    const atRisk = priorityProjects.filter(p => p.delayProbability > 50)
    return `${atRisk.length} projets présentent un risque de retard élevé :\n\n${atRisk.map(p => `**${p.name}** : ${p.delayProbability}% de probabilité de retard`).join('\n\n')}\n\nJe recommande d'appliquer les actions du plan de contingence pour ces projets.`
  }
  
  if (q.includes('prévision') || q.includes('futur') || q.includes('prévoir')) {
    return `Voici les prévisions sur 3, 6 et 12 mois :\n\n**3 mois** : Performance estimée à 89%, ${forecasts[0].projects} projets actifs\n**6 mois** : Performance estimée à 91%, ${forecasts[1].projects} projets actifs\n**12 mois** : Performance estimée à 93%, ${forecasts[2].projects} projets actifs\n\nTendance : Croissance globale positive avec une amélioration progressive des performances.`
  }
  
  if (q.includes('budget') || q.includes('dépense') || q.includes('coût')) {
    const totalBudget = departments.reduce((acc, d) => acc + d.budget, 0)
    const totalUsed = departments.reduce((acc, d) => acc + d.budgetUsed, 0)
    const marketingOver = departments.find(d => d.id === 'dept-marketing')
    return `Consommation budgétaire globale : **${Math.round((totalUsed / totalBudget) * 100)}%** (${(totalUsed / 1000000).toFixed(1)}M / ${(totalBudget / 1000000).toFixed(1)}M FCFA)\n\n⚠️ **Alerte** : Le Marketing a consommé ${Math.round((marketingOver!.budgetUsed / marketingOver!.budget) * 100)}% de son budget à 45% de l'année. Une révision est recommandée.`
  }
  
  if (q.includes('recommandation') || q.includes('conseil') || q.includes('que faire')) {
    return `Voici les 3 recommandations prioritaires du jour :\n\n1. **${aiRecommendations[0].title}** (${aiRecommendations[0].impact})\n2. **${aiRecommendations[1].title}** (${aiRecommendations[1].impact})\n3. **${aiRecommendations[2].title}** (${aiRecommendations[2].impact})\n\nSouhaitez-vous des détails sur l'une de ces recommandations ?`
  }
  
  return `Je comprends votre question. Basé sur l'analyse des données actuelles, voici ce que je peux vous dire :\n\n• **${projects.filter(p => p.status === 'en_cours').length} projets actifs** dont ${priorityProjects.length} nécessitent une attention particulière\n• **Score global** : 87/100 (+4.2% vs mois dernier)\n• **${aiRecommendations.length} recommandations** en attente d'action\n\nSouhaitez-vous une analyse plus spécifique sur l'un de ces points ?`
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([initialMessage])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response = generateResponse(userMessage.content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion)
    setTimeout(() => {
      handleSend()
    }, 100)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--primary-500)] hover:bg-[var(--primary-600)] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
        title="Assistant IA"
      >
        <Bot className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* AI Panel */}
      <div className="w-96 bg-white rounded-2xl shadow-2xl border border-[var(--gray-200)] overflow-hidden mb-4">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--gray-200)] bg-gradient-to-r from-[var(--primary-50)] to-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--primary-500)] rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">ZEN AI</h3>
              <p className="text-xs text-[var(--text-muted)]">Assistant décisionnel</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-[var(--gray-100)] rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-[var(--text-muted)]" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-[var(--surface-secondary)]">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  message.role === 'user'
                    ? 'bg-[var(--primary-500)] text-white'
                    : 'bg-white border border-[var(--gray-200)] text-[var(--text-primary)]'
                }`}
              >
                <div className="whitespace-pre-wrap">{message.content}</div>
                
                {message.suggestions && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs px-2.5 py-1.5 bg-[var(--primary-50)] hover:bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full transition-colors flex items-center gap-1"
                      >
                        {suggestion}
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-[var(--gray-200)] rounded-2xl p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-[var(--primary-400)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-[var(--primary-400)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-[var(--primary-400)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-[var(--gray-200)] bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez votre question..."
              className="flex-1 px-3 py-2 bg-[var(--gray-100)] border-0 rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-300)]"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2 bg-[var(--primary-500)] hover:bg-[var(--primary-600)] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
