import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { BackgroundEffects } from './components/BackgroundEffects'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { ElectronicsPage } from './pages/ElectronicsPage'
import { MotorsPage } from './pages/MotorsPage'
import { RealEstatePage } from './pages/RealEstatePage'

function AnimatedRoutes() {
  const location = useLocation()
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/electronics" element={<ElectronicsPage />} />
        <Route path="/motors" element={<MotorsPage />} />
        <Route path="/farms" element={<RealEstatePage />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gradient-to-br from-primary-black via-secondary-black to-tertiary-black text-primary-silver">
        <BackgroundEffects />
        <Navigation />
        <main className="relative z-10">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App