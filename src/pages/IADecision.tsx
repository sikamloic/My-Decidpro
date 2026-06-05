import { useState } from 'react'
import { Brain, Sparkles, TrendingUp, AlertTriangle, Target, Lightbulb, MessageSquare, Send } from 'lucide-react'
import { aiRecommendations } from '../data/zenAfricaData'
import Badge from '../components/UI/Badge'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  suggestions?: string[]
}

const initialMessages: ChatMessage[] = [
  {
    role: 'assistant',
    content: 'Bonjour ! Je suis ZEN AI, votre assistant décisionnel. Je peux analyser vos données, détecter des tendances et générer des recommandations stratégiques. Comment puis-je vous aider aujourd\'hui ?',
    suggestions: [
      'Quels sont les projets les plus risqués ?',
      'Quel département est le plus performant ?',
      'Analyser les tendances budgétaires',
      'Prévisions pour le prochain trimestre'
    ]
  }
]

const mockResponses: Record<string, string> = {
  'projets risqués': 'Basé sur l\'analyse actuelle, les projets présentant le plus de risques sont :\n\n1. **Déploiement Mutzig Star** - Risque de retard de 78%\n2. **Refonte Site Web Port Autonome de Douala** - Risques techniques liés aux systèmes legacy\n3. **Projet Doppel** - Architecture complexe et phase MVP en retard\n\nJe recommande une révision immédiate des ressources allouées à ces projets.',
  'département performant': 'Le département **Ressources Humaines** est actuellement le plus performant avec un score de **92%**.\n\nPoints forts identifiés :\n- Productivité en hausse de 18% sur 3 mois\n- Processus d\'automatisation efficaces\n- Livraison à 95% des objectifs\n\nLe département Marketing suit avec 90% malgré des défis budgétaires.',
  'tendances budgétaires': 'Analyse des tendances budgétaires :\n\n**Alertes :**\n- Marketing : 80% du budget consommé à 45% de l\'année\n- Prévision de dépassement de 15% si tendance continue\n\n**Points positifs :**\n- Finance : 53% consommé, gestion optimale\n- IT : 58% consommé, excellente maîtrise',
  'prévisions': 'Prévisions pour le prochain trimestre :\n\n**Performance :**\n- Le département IT devrait atteindre 91% (+3 points)\n- Croissance globale projetée à 25-28%\n\n**Risques :**\n- Projet ENEO : risque de retard élevé (65% probabilité)\n- Dépenses marketing : +15% attendues',
}

export default function IADecision() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const lowercaseInput = input.toLowerCase()
      let response = 'Je comprends votre question. Voici mon analyse :\n\n'
      
      if (lowercaseInput.includes('risque') || lowercaseInput.includes('projets')) {
        response += mockResponses['projets risqués']
      } else if (lowercaseInput.includes('département') || lowercaseInput.includes('performant')) {
        response += mockResponses['département performant']
      } else if (lowercaseInput.includes('budget') || lowercaseInput.includes('tendance')) {
        response += mockResponses['tendances budgétaires']
      } else if (lowercaseInput.includes('prévision') || lowercaseInput.includes('trimestre')) {
        response += mockResponses['prévisions']
      } else {
        response += 'Basé sur l\'analyse des données actuelles, je recommande de :\n\n1. Surveiller de près les projets critiques (Mutzig Star, PAD)\n2. Optimiser l\'allocation des ressources IT\n3. Revoir la stratégie marketing pour maîtriser les coûts\n\nSouhaitez-vous une analyse plus spécifique sur l\'un de ces points ?'
      }

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        suggestions: ['Donner plus de détails', 'Générer un rapport', 'Exporter les données']
      }
      
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">IA Décisionnelle</h2>
          <p className="text-sm text-[#94a3b8]">Intelligence Artificielle & Recommandations</p>
        </div>
        <Badge variant="excellent" dot pulse className="ml-auto" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2 card-premium p-0 overflow-hidden">
          <div className="p-4 border-b border-[rgba(148,163,184,0.1)] flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-white">Assistant ZEN AI</span>
            <span className="text-xs text-[#64748b] ml-auto">Powered by Analytics</span>
          </div>
          
          <div className="h-[400px] overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.role === 'user' 
                    ? 'bg-blue-500/20 border border-blue-500/30 text-white' 
                    : 'bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{msg.content}</p>
                  {msg.suggestions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.suggestions.map((suggestion, sidx) => (
                        <button
                          key={sidx}
                          onClick={() => {
                            setInput(suggestion)
                            setTimeout(() => handleSend(), 100)
                          }}
                          className="text-xs px-2 py-1 rounded bg-[rgba(59,130,246,0.2)] text-blue-300 hover:bg-[rgba(59,130,246,0.3)] transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] p-3 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-[rgba(148,163,184,0.1)]">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez votre question à ZEN AI..."
                className="flex-1 bg-[rgba(148,163,184,0.1)] border border-[rgba(148,163,184,0.2)] rounded-lg px-3 py-2 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-blue-500/50"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-400 hover:bg-blue-500/30 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Recommendations Panel */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">Recommandations IA</h3>
          </div>

          {aiRecommendations.slice(0, 4).map((rec) => (
            <div key={rec.id} className="card-premium p-4 hover:border-blue-500/30 transition-colors">
              <div className="flex items-start gap-2 mb-2">
                {rec.category === 'strategy' && <Target className="w-4 h-4 text-purple-400" />}
                {rec.category === 'budget' && <TrendingUp className="w-4 h-4 text-emerald-400" />}
                {rec.category === 'risk' && <AlertTriangle className="w-4 h-4 text-red-400" />}
                {rec.category === 'performance' && <Sparkles className="w-4 h-4 text-amber-400" />}
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-white">{rec.title}</h4>
                  <p className="text-xs text-[#94a3b8] mt-1 line-clamp-2">{rec.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[rgba(148,163,184,0.1)]">
                <span className="text-xs text-[#64748b]">{rec.impact.metric}: <span className="text-white font-medium">{rec.impact.value}{rec.impact.unit}</span></span>
                <Badge variant={rec.priority === 'critical' ? 'haute' : rec.priority === 'high' ? 'moyenne' : 'faible'} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
