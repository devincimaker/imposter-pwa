import { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useGameConfig, useGameSession } from '../store/gameStore'
import type { Player } from '../store/gameStore'
import { useFeedback } from '../hooks/useFeedback'

interface ResultsState {
  civiliansWin: boolean
  eliminatedPlayer?: Player
  wasImpostor?: boolean
  secretWord?: string
}

export default function ResultsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { players } = useGameConfig()
  const { playerRoles, roundNumber, secretWord: storeSecretWord, resetSession } = useGameSession()
  const { feedback } = useFeedback()
  const feedbackPlayedRef = useRef(false)

  const state = location.state as ResultsState | null
  const civiliansWin = state?.civiliansWin ?? true
  const secretWord = state?.secretWord || storeSecretWord

  // Play victory/defeat sound on mount
  useEffect(() => {
    if (!feedbackPlayedRef.current) {
      feedbackPlayedRef.current = true
      if (civiliansWin) {
        feedback.victory()
      } else {
        feedback.defeat()
      }
    }
  }, [civiliansWin, feedback])

  // Find all impostors
  const impostors = playerRoles
    .filter(r => r.isImpostor)
    .map(r => players.find(p => p.id === r.playerId))
    .filter(Boolean) as Player[]

  const handleNewGame = () => {
    resetSession()
    navigate('/')
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={handleNewGame}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">✕</span>
          </button>
          <div className="flex-1 text-center">
            <span className="text-purple-300 text-sm">Resultados</span>
          </div>
          <div className="w-11" />
        </header>

        {/* Results content */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            {civiliansWin ? (
              <>
                <span className="text-8xl mb-6 block animate-bounce-in">🎉</span>
                <h2 className="text-3xl font-bold text-white mb-2 animate-fade-in-up delay-200">
                  ¡Has pillado a los Impostores!
                </h2>
                <p className="text-green-400 text-xl animate-fade-in-up delay-300">¡Victoria! Ganan los Civiles</p>
              </>
            ) : (
              <>
                <span className="text-8xl mb-6 block animate-bounce-in">🕵️</span>
                <h2 className="text-3xl font-bold text-white mb-2 animate-fade-in-up delay-200">
                  ¡Los Impostores ganan!
                </h2>
                <p className="text-red-400 text-xl animate-fade-in-up delay-300">Los civiles han sido engañados</p>
              </>
            )}
          </div>

          <div className="card w-full animate-scale-in delay-400">
            <h3 className="text-lg font-semibold text-white mb-4">Resumen del juego</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-purple-300">Palabra secreta:</span>
                <span className="text-white font-semibold text-lg">{secretWord || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-purple-300">Impostores:</span>
                <div className="text-right">
                  {impostors.map((impostor) => (
                    <p key={impostor.id} className="text-red-400 font-medium">
                      {impostor.name}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-300">Rondas jugadas:</span>
                <span className="text-white font-medium">{roundNumber}</span>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer>
          <button onClick={handleNewGame} className="btn btn-primary w-full">
            Nuevo Juego
          </button>
        </footer>
      </div>
    </div>
  )
}
