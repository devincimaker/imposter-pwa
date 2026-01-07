import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useGameSession } from '../store/gameStore'
import type { Player } from '../store/gameStore'
import ExitGameDialog from '../components/ExitGameDialog'
import { useFeedback } from '../hooks/useFeedback'

interface RoundResultState {
  eliminatedPlayer: Player
  wasImpostor: boolean
  remainingImpostors: number
}

export default function RoundResultPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setPhase } = useGameSession()
  const { feedback } = useFeedback()
  const [showExitDialog, setShowExitDialog] = useState(false)
  const feedbackPlayedRef = useRef(false)

  const state = location.state as RoundResultState | null

  // Play feedback sound on mount
  useEffect(() => {
    if (!feedbackPlayedRef.current && state) {
      feedbackPlayedRef.current = true
      if (state.wasImpostor) {
        feedback.caught()
      } else {
        feedback.wrongVote()
      }
    }
  }, [state, feedback])

  if (!state) {
    navigate('/')
    return null
  }

  const { eliminatedPlayer, wasImpostor, remainingImpostors } = state

  const handleContinue = () => {
    setPhase('discussion')
    navigate('/game/discussion')
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom page-enter">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col items-center justify-center">
        <div className="text-center">
          {wasImpostor ? (
            // Caught an impostor
            <>
              <span className="text-8xl mb-6 block animate-bounce-in">🎯</span>
              <h2 className="text-3xl font-bold text-white mb-2 animate-fade-in-up delay-200">
                ¡Has pillado a un Impostor!
              </h2>
              <p className="text-purple-300 mb-8 animate-fade-in-up delay-300">
                {remainingImpostors > 0
                  ? `Solo queda ${remainingImpostors} por atrapar`
                  : '¡Era el último!'}
              </p>
            </>
          ) : (
            // Wrong vote - civilian eliminated
            <>
              <span className="text-8xl mb-6 block animate-bounce-in">😓</span>
              <h2 className="text-3xl font-bold text-white mb-2 animate-fade-in-up delay-200">
                ¡Respuesta incorrecta!
              </h2>
              <p className="text-purple-300 mb-8 animate-fade-in-up delay-300">Has eliminado a un Civil</p>
            </>
          )}

          <div className="card mb-8 animate-scale-in delay-400">
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                <span className="text-white text-xl">👤</span>
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">{eliminatedPlayer.name}</p>
                <p className={wasImpostor ? 'text-red-400' : 'text-blue-400'}>
                  {wasImpostor ? 'Era Impostor' : 'Era Civil'}
                </p>
              </div>
            </div>
          </div>

          {!wasImpostor && (
            <p className="text-yellow-400 text-sm mb-8 animate-fade-in delay-500">
              El impostor sigue entre vosotros...
            </p>
          )}

          <button onClick={handleContinue} className="btn btn-primary w-full mb-3">
            Sigue Jugando
          </button>
          <button
            onClick={() => setShowExitDialog(true)}
            className="btn btn-secondary w-full"
          >
            Terminar Partida
          </button>
        </div>
      </div>

      <ExitGameDialog
        isOpen={showExitDialog}
        onClose={() => setShowExitDialog(false)}
      />
    </div>
  )
}
