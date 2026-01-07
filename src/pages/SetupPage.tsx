import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig, useGameSession } from '../store/gameStore'
import HelpModal from '../components/HelpModal'

export default function SetupPage() {
  const navigate = useNavigate()
  const { players, duration, selectedPackIds, impostorCount, hintMode, setImpostorCount, setHintMode } = useGameConfig()
  const resetSession = useGameSession(state => state.resetSession)
  const [showHelpModal, setShowHelpModal] = useState(false)

  // Calculate max impostors (max 1/3 of players)
  const maxImpostors = Math.max(1, Math.floor(players.length / 3))
  const canStartGame = players.length >= 3 && selectedPackIds.length >= 1

  const handleStartGame = () => {
    resetSession() // Clear any previous game
    navigate('/game')
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/settings')}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">⚙️</span>
          </button>
          <div className="flex-1 text-center">
            <div className="text-4xl mb-1">🕵️</div>
            <h1 className="text-3xl font-bold text-white">Impostor</h1>
          </div>
          <button
            onClick={() => setShowHelpModal(true)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Main content */}
        <main className="space-y-4">
          <div className="card">
            <h2 className="text-lg font-semibold text-purple-300 mb-2">¡Bienvenido a Impostor!</h2>
            <p className="text-gray-300 text-sm">
              Un divertido juego de fiesta donde los jugadores intentan identificar al impostor entre ellos.
            </p>
          </div>

          {/* Game Mode (placeholder for future modes) */}
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <span className="text-white">Modo de juego</span>
              <span className="text-purple-300 font-semibold">Clásico</span>
            </div>
          </div>

          {/* Players */}
          <button
            onClick={() => navigate('/players')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Jugadores</span>
              <span className="text-purple-300 font-semibold">{players.length} →</span>
            </div>
          </button>

          {/* Impostor Count */}
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-white">Impostores</span>
                <span className="text-xs text-purple-400" title="El impostor no conoce la palabra secreta">ⓘ</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setImpostorCount(Math.max(1, impostorCount - 1))}
                  className="w-8 h-8 rounded-full bg-dark-600 text-white flex items-center justify-center"
                  disabled={impostorCount <= 1}
                >
                  -
                </button>
                <span className="text-purple-300 font-semibold w-6 text-center">{impostorCount}</span>
                <button
                  onClick={() => setImpostorCount(Math.min(maxImpostors, impostorCount + 1))}
                  className="w-8 h-8 rounded-full bg-dark-600 text-white flex items-center justify-center"
                  disabled={impostorCount >= maxImpostors}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Hint Mode Toggle */}
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-white">Pista para Impostores</span>
                <p className="text-xs text-purple-400 mt-1">
                  {hintMode ? 'Los impostores ven una pista relacionada' : 'Los impostores no ven ninguna palabra'}
                </p>
              </div>
              <button
                onClick={() => setHintMode(!hintMode)}
                className={`w-14 h-8 rounded-full transition-colors ${hintMode ? 'bg-green-500' : 'bg-dark-600'}`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-transform mx-1 ${hintMode ? 'translate-x-6' : ''}`} />
              </button>
            </div>
          </div>

          {/* Word Packs */}
          <button
            onClick={() => navigate('/packs')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Paquetes de palabras</span>
              <span className="text-purple-300 font-semibold">{selectedPackIds.length} Paquetes →</span>
            </div>
          </button>

          {/* Duration */}
          <button
            onClick={() => navigate('/duration')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Duración</span>
              <span className="text-purple-300 font-semibold">{duration} min →</span>
            </div>
          </button>
        </main>

        {/* Start button */}
        <footer className="mt-8">
          <button
            onClick={handleStartGame}
            disabled={!canStartGame}
            className={`btn btn-primary w-full text-lg ${!canStartGame ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Iniciar Juego
          </button>
          {!canStartGame && (
            <p className="text-center text-purple-400 text-sm mt-2">
              {players.length < 3 ? 'Mínimo 3 jugadores' : 'Selecciona al menos 1 paquete'}
            </p>
          )}
        </footer>
      </div>

      <HelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        phase="setup"
      />
    </div>
  )
}
