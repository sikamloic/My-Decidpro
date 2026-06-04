import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import AIAssistant from './components/AI/AIAssistant'

// Pages principales - 5 modules
import Dashboard from './pages/Dashboard'
import Projets from './pages/Projets'
import AnalysePrevisions from './pages/AnalysePrevisions'
import RisquesAlertes from './pages/RisquesAlertes'
import Administration from './pages/Administration'

// Pages détaillées
import ProjectDetail from './pages/ProjectDetail'
import Simulation from './pages/Simulation'

// Page de connexion
import Login from './pages/Login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projets" element={<Projets />} />
          <Route path="projets/:id" element={<ProjectDetail />} />
          <Route path="analyse" element={<AnalysePrevisions />} />
          <Route path="risques" element={<RisquesAlertes />} />
          <Route path="administration" element={<Administration />} />
          <Route path="simulation" element={<Simulation />} />
        </Route>
      </Routes>
      <AIAssistant />
    </BrowserRouter>
  )
}

export default App
