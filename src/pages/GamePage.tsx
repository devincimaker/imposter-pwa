import { useEffect, useState, useRef, useCallback } from 'react'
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
  const [hasSeenCard, setHasSeenCard] = useState(false) // Track if player has seen the card at least once
  const [showExitDialog, setShowExitDialog] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  // Swipe-and-hold state
  const [dragOffset, setDragOffset] = useState(0)
  const dragStartY = useRef(0)
  const isDragging = useRef(false)
  const cardRef = useRef<HTMLDivElement>(null)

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

  // Threshold for revealing the card (pixels to drag up)
  const REVEAL_THRESHOLD = 100

  // Handle touch/pointer start
  const handleDragStart = useCallback((clientY: number) => {
    isDragging.current = true
    dragStartY.current = clientY
  }, [])

  // Handle touch/pointer move
  const handleDragMove = useCallback((clientY: number) => {
    if (!isDragging.current) return

    const delta = dragStartY.current - clientY // Positive when dragging up
    const offset = Math.max(0, Math.min(delta, REVEAL_THRESHOLD * 1.5)) // Clamp
    setDragOffset(offset)

    // If dragged past threshold, mark as revealed and play sound
    if (offset >= REVEAL_THRESHOLD && !cardRevealed) {
      setCardRevealed(true)
      if (!hasSeenCard) {
        feedback.reveal()
        setHasSeenCard(true)
      }
    }
  }, [cardRevealed, hasSeenCard, feedback])

  // Handle touch/pointer end - card drops back
  const handleDragEnd = useCallback(() => {
    isDragging.current = false
    setDragOffset(0)
    setCardRevealed(false)
  }, [])

  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientY)
  }

  const handleTouchEnd = () => {
    handleDragEnd()
  }

  // Mouse event handlers (for desktop testing)
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientY)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientY)
  }

  const handleMouseUp = () => {
    handleDragEnd()
  }

  const handleMouseLeave = () => {
    if (isDragging.current) {
      handleDragEnd()
    }
  }

  const handleNextPlayer = () => {
    if (isLastPlayer) {
      // All players have seen their cards, go to countdown
      setPhase('countdown')
      navigate('/game/countdown')
    } else {
      nextPlayer()
      setCardRevealed(false)
      setHasSeenCard(false)
      setDragOffset(0)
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

          {/* Swipe-and-hold card container */}
          <div
            ref={cardRef}
            className="relative w-full max-w-xs aspect-[3/4] select-none touch-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            {/* Revealed content (background) */}
            <div className="card absolute inset-0 flex items-center justify-center overflow-hidden">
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
                        Aquí no hay pistas... Engaña a todos para ganar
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
                    La palabra es secreta. Da pistas sin revelarla
                  </p>
                </div>
              )}
            </div>

            {/* Cover card (foreground) - slides up when dragged */}
            <div
              className="card absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform duration-100"
              style={{
                transform: `translateY(-${dragOffset}px)`,
                opacity: cardRevealed ? 0 : 1,
                pointerEvents: cardRevealed ? 'none' : 'auto',
              }}
            >
              <div className="text-center">
                <span className="text-6xl mb-4 block">🎴</span>
                <p className="text-purple-300">Desliza hacia arriba</p>
                <p className="text-purple-300 text-sm">Solo tú debes verla</p>
                {/* Swipe indicator */}
                <div className="mt-4 flex flex-col items-center animate-bounce">
                  <span className="text-purple-400 text-2xl">↑</span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer>
          {hasSeenCard && (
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
