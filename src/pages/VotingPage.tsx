import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig, useGameSession } from '../store/gameStore'
import { processVote } from '../utils/gameLogic'
import ExitGameDialog from '../components/ExitGameDialog'
import HelpModal from '../components/HelpModal'
import { useWakeLock } from '../hooks/useWakeLock'
import { useFeedback } from '../hooks/useFeedback'

export default function VotingPage() {
  const navigate = useNavigate()
  const { players } = useGameConfig()
  const { playerRoles, eliminatedPlayerIds, eliminatePlayer, setPhase, endGame, secretWord } = useGameSession()

  // Keep screen awake during voting
  useWakeLock(true)

  const { feedback } = useFeedback()

  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  // Filter out eliminated players
  const activePlayers = players.filter(p => !eliminatedPlayerIds.includes(p.id))

  const handleVote = () => {
    if (!selectedPlayerId) return

    // Play vote sound
    feedback.vote()

    const result = processVote(selectedPlayerId, players, playerRoles, eliminatedPlayerIds)
    eliminatePlayer(selectedPlayerId)

    // Navigate to appropriate result screen
    if (result.gameOver) {
      endGame()
      navigate('/results', {
        state: {
          civiliansWin: result.civiliansWin,
          eliminatedPlayer: result.eliminatedPlayer,
          wasImpostor: result.wasImpostor,
          secretWord
        }
      })
    } else {
      // Game continues
      navigate('/game/result', {
        state: {
          eliminatedPlayer: result.eliminatedPlayer,
          wasImpostor: result.wasImpostor,
          remainingImpostors: result.remainingImpostors
        }
      })
    }
  }

  const handleBackToDiscussion = () => {
    setPhase('discussion')
    navigate('/game/discussion')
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
            <span className="text-purple-300 text-sm">Votación</span>
          </div>
          <button
            onClick={() => setShowHelpModal(true)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 flex flex-col">
          <div className="text-center mb-6">
            <span className="text-4xl mb-2 block">🗳️</span>
            <h2 className="text-xl font-bold text-white mb-2">Votación</h2>
            <p className="text-purple-300 text-sm">
              ¿Quién creen que es el Impostor?
            </p>
          </div>

          {/* Player grid */}
          <div className="grid grid-cols-2 gap-3 flex-1 overflow-y-auto mb-4">
            {activePlayers.map((player) => {
              const isSelected = selectedPlayerId === player.id
              return (
                <button
                  key={player.id}
                  onClick={() => setSelectedPlayerId(player.id)}
                  className={`card-elevated flex flex-col items-center py-4 relative transition-all ${
                    isSelected ? 'ring-2 ring-green-500 bg-green-500/10' : ''
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 text-green-500 text-lg">✓</span>
                  )}
                  <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center mb-2">
                    <span className="text-white text-xl">👤</span>
                  </div>
                  <span className="text-white font-medium text-sm">{player.name}</span>
                </button>
              )
            })}
          </div>
        </main>

        {/* Footer */}
        <footer className="space-y-3">
          {selectedPlayerId ? (
            <button onClick={handleVote} className="btn btn-primary w-full">
              Confirmar Voto
            </button>
          ) : null}
          <button
            onClick={handleBackToDiscussion}
            className="btn btn-secondary w-full"
          >
            Volver a Discusión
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
        phase="voting"
      />
    </div>
  )
}
