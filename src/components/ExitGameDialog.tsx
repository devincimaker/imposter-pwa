import { useNavigate } from 'react-router-dom'
import { useGameSession } from '../store/gameStore'

interface ExitGameDialogProps {
  isOpen: boolean
  onClose: () => void
}

export default function ExitGameDialog({ isOpen, onClose }: ExitGameDialogProps) {
  const navigate = useNavigate()
  const { resetSession } = useGameSession()

  if (!isOpen) return null

  const handleConfirm = () => {
    resetSession()
    navigate('/')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative card w-80 mx-4 text-center">
        <span className="text-5xl mb-4 block">🚪</span>
        <h3 className="text-xl font-bold text-white mb-2">
          ¿Salir del juego?
        </h3>
        <p className="text-purple-300 text-sm mb-6">
          Se perderá todo el progreso de la partida actual.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="btn btn-secondary flex-1"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="btn flex-1 bg-red-600 text-white"
          >
            Salir
          </button>
        </div>
      </div>
    </div>
  )
}
