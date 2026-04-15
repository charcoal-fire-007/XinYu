import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import BottomTabBar from './components/BottomTabBar'
import Home from './pages/Home'
import Therapy from './pages/Therapy'
import QuickRelief from './pages/QuickRelief'
import TreeHole from './pages/TreeHole'
import Profile from './pages/Profile'
import Onboarding from './pages/Onboarding'

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-bg">
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/" element={<Home />} />
          <Route path="/therapy" element={<Therapy />} />
          <Route path="/quick-relief" element={<QuickRelief />} />
          <Route path="/tree-hole" element={<TreeHole />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomTabBar />
      </div>
    </Router>
  )
}

export default App