import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ModulePage from './pages/Module'
import Flashcards from './pages/Flashcards'
import Glossary from './pages/Glossary'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modul/:id" element={<ModulePage />} />
          <Route path="/lernkarten" element={<Flashcards />} />
          <Route path="/lernkarten/:moduleId" element={<Flashcards />} />
          <Route path="/glossar" element={<Glossary />} />
        </Routes>
        <Navbar />
      </div>
    </HashRouter>
  )
}
