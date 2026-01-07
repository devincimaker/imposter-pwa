import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import SetupPage from './pages/SetupPage'
import PlayersPage from './pages/PlayersPage'
import DurationPage from './pages/DurationPage'
import PacksPage from './pages/PacksPage'
import SettingsPage from './pages/SettingsPage'
import CreatePackPage from './pages/CreatePackPage'
import GamePage from './pages/GamePage'
import CountdownPage from './pages/CountdownPage'
import DiscussionPage from './pages/DiscussionPage'
import VotingPage from './pages/VotingPage'
import RoundResultPage from './pages/RoundResultPage'
import ResultsPage from './pages/ResultsPage'

// Component to handle deep link protection
// Redirects to setup if user tries to access game routes directly
function RouteGuard({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  // Check if user came from within the app or directly via URL
  // For now, we allow all navigation but this can be enhanced with state checks
  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0)
  }, [location.pathname])

  return <>{children}</>
}

function AppRoutes() {
  return (
    <RouteGuard>
      <Routes>
        {/* Setup/Home route */}
        <Route path="/" element={<SetupPage />} />
        <Route path="/setup" element={<Navigate to="/" replace />} />

        {/* Configuration routes */}
        <Route path="/players" element={<PlayersPage />} />
        <Route path="/duration" element={<DurationPage />} />
        <Route path="/packs" element={<PacksPage />} />
        <Route path="/packs/create" element={<CreatePackPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Game routes */}
        <Route path="/game" element={<GamePage />} />
        <Route path="/game/countdown" element={<CountdownPage />} />
        <Route path="/game/discussion" element={<DiscussionPage />} />
        <Route path="/game/voting" element={<VotingPage />} />
        <Route path="/game/result" element={<RoundResultPage />} />
        <Route path="/results" element={<ResultsPage />} />

        {/* Catch-all: redirect unknown routes to setup */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </RouteGuard>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
