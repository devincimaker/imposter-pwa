import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig, useGameSession, type Player } from '../store/gameStore'
import { useCustomPacks } from '../store/customPacksStore'
import { initializeGame } from '../utils/gameLogic'
import ExitGameDialog from '../components/ExitGameDialog'
import HelpModal from '../components/HelpModal'
import { useWakeLock } from '../hooks/useWakeLock'
import { useFeedback } from '../hooks/useFeedback'

export default function GamePage() {
  const navigate = useNavigate()
  const { players, selectedPackIds, impostorCount, hintMode } = useGameConfig()
  const { isActive, playerRoles, currentPlayerIndex, startGame, setPhase, nextPlayer } = useGameSession()
  const { customPacks } = useCustomPacks()

  // Keep screen awake during gameplay
  useWakeLock(true)

  const { feedback } = useFeedback()

  const [shuffledPlayers, setShuffledPlayers] = useState<Player[]>([])
  const [cardRevealed, setCardRevealed] = useState(false)
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  // Initialize game on mount if not active
  useEffect(() => {
    if (!isActive) {
      const result = initializeGame(players, selectedPackIds, impostorCount, hintMode, customPacks)
      if (result) {
        setShuffledPlayers(result.shuffledPlayers)
        startGame(result.playerRoles, result.secretWord, result.firstPlayerIndex)
      } else {
        // Invalid game config, go back to setup
        navigate('/')
      }
    }
  }, [])

  // Get current player info
  const currentPlayer = shuffledPlayers[currentPlayerIndex] || players[currentPlayerIndex]
  const currentRole = playerRoles.find(r => r.playerId === currentPlayer?.id)
  const isLastPlayer = currentPlayerIndex === players.length - 1

  const handleRevealCard = () => {
    feedback.reveal()
    setCardRevealed(true)
  }

  const handleNextPlayer = () => {
    if (isLastPlayer) {
      // All players have seen their cards, go to countdown
      setPhase('countdown')
      navigate('/game/countdown')
    } else {
      nextPlayer()
      setCardRevealed(false)
    }
  }

  const handleExit = () => {
    setShowExitDialog(true)
  }

  if (!currentPlayer) {
    return null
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
            <span className="text-purple-300 text-sm">
              Jugador {currentPlayerIndex + 1} de {players.length}
            </span>
          </div>
          <button
            onClick={() => setShowHelpModal(true)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Game content */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            <p className="text-purple-300 mb-2">Turno de</p>
            <h2 className="text-3xl font-bold text-white mb-6">{currentPlayer.name}</h2>
          </div>

          {!cardRevealed ? (
            // Card face down
            <button
              onClick={handleRevealCard}
              className="card w-full max-w-xs aspect-[3/4] flex items-center justify-center active:scale-95 transition-transform"
            >
              <div className="text-center">
                <span className="text-6xl mb-4 block">🎴</span>
                <p className="text-purple-300">Toca para ver tu carta</p>
                <p className="text-purple-300 text-sm">Solo tú debes verla</p>
              </div>
            </button>
          ) : (
            // Card revealed
            <div className="card w-full max-w-xs aspect-[3/4] flex items-center justify-center">
              {currentRole?.isImpostor ? (
                // Impostor card
                <div className="text-center">
                  <span className="text-6xl mb-4 block">🕵️</span>
                  <p className="text-red-400 text-2xl font-bold mb-4">¡Impostor!</p>
                  {currentRole.hint ? (
                    <>
                      <p className="text-gray-300 text-sm mb-2">Tu pista es:</p>
                      <p className="text-xl font-semibold text-white">{currentRole.hint}</p>
                      <p className="text-gray-400 text-xs mt-4">
                        Esta NO es la palabra secreta
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-gray-300 text-sm">No tienes palabra</p>
                      <p className="text-gray-400 text-xs mt-4">
                        Engaña a todos para ganar
                      </p>
                    </>
                  )}
                </div>
              ) : (
                // Civilian card
                <div className="text-center">
                  <span className="text-6xl mb-4 block">👥</span>
                  <p className="text-blue-400 text-2xl font-bold mb-4">Civil</p>
                  <p className="text-gray-300 text-sm mb-2">Tu palabra es:</p>
                  <p className="text-2xl font-bold text-white">{currentRole?.word}</p>
                  <p className="text-gray-400 text-xs mt-4">
                    Da pistas sin revelarla
                  </p>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer>
          {cardRevealed && (
            <>
              {isLastPlayer && (
                <p className="text-center text-purple-300 text-sm mb-4">
                  ¡Todos han visto su palabra!
                </p>
              )}
              <button
                onClick={handleNextPlayer}
                className="btn btn-primary w-full"
              >
                {isLastPlayer ? 'Iniciar discusión' : 'Jugador siguiente'}
              </button>
            </>
          )}
        </footer>
      </div>

      <ExitGameDialog
        isOpen={showExitDialog}
        onClose={() => setShowExitDialog(false)}
      />
      <HelpModal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        phase="card-reveal"
      />
    </div>
  )
}
