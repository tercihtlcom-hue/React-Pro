import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home'
import MemberDetail from './pages/MemberDetail'
import PageTransition from './components/PageTransition'

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/member/:id" element={<MemberDetail />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  )
}

export default App