import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig, useGameSession } from '../store/gameStore'
import ExitGameDialog from '../components/ExitGameDialog'
import HelpModal from '../components/HelpModal'
import { useWakeLock } from '../hooks/useWakeLock'
import { useFeedback } from '../hooks/useFeedback'

export default function DiscussionPage() {
  const navigate = useNavigate()
  const { duration } = useGameConfig()
  const { setPhase } = useGameSession()

  // Keep screen awake during discussion
  useWakeLock(true)

  const { feedback } = useFeedback()

  const totalSeconds = duration * 60
  const [timeLeft, setTimeLeft] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(true)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)
  const timerEndedRef = useRef(false)

  // Timer countdown
  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          // Play timer end sound once
          if (!timerEndedRef.current) {
            timerEndedRef.current = true
            feedback.timerEnd()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isRunning, timeLeft, feedback])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = (totalSeconds - timeLeft) / totalSeconds

  const handleVote = () => {
    setPhase('voting')
    navigate('/game/voting')
  }

  const handleExit = () => {
    setShowExitDialog(true)
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={handleExit}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">✕</span>
          </button>
          <div className="flex-1 text-center">
            <span className="text-purple-300 text-sm">Discusión</span>
          </div>
          <button
            onClick={() => setShowHelpModal(true)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            <span className="text-5xl mb-4 block">💬</span>
            <h2 className="text-2xl font-bold text-white mb-2">Debate</h2>
            <p className="text-purple-300 text-sm">
              Dad pistas sobre la palabra sin revelarla
            </p>
          </div>

          {/* Circular timer */}
          <div className="relative w-48 h-48 mb-8">
            {/* Background circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="rgba(139, 92, 246, 0.2)"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke={timeLeft <= 30 ? '#ef4444' : '#22c55e'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress)}`}
                className="transition-all duration-1000"
              />
            </svg>
            {/* Timer text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-4xl font-bold ${timeLeft <= 30 ? 'text-red-400' : 'text-white'}`}>
                {minutes}:{seconds.toString().padStart(2, '0')}
              </span>
            </div>
          </div>

          {timeLeft === 0 && (
            <p className="text-yellow-400 text-center mb-4">
              ¡Tiempo terminado! Es hora de votar.
            </p>
          )}
        </main>

        {/* Footer */}
        <footer>
          <button onClick={handleVote} className="btn btn-primary w-full">
            Votar
          </button>
        </footer>
      </div>

      <ExitGameDialog
        isOpen={showExitDialog}
        onClose={() => setShowExitDialog(false)}
      />
      <HelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        phase="discussion"
      />
    </div>
  )
}
