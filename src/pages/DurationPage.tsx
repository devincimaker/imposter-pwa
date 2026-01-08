import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig } from '../store/gameStore'

const durations = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function DurationPage() {
  const navigate = useNavigate()
  const { duration, setDuration, players } = useGameConfig()

  // Local state for pending selection (not committed until Save)
  const [pendingDuration, setPendingDuration] = useState(duration)

  // Recommend ~1 min per player
  const recommendedDuration = Math.min(10, Math.max(3, players.length))

  const handleSelect = (mins: number) => {
    setPendingDuration(mins)
  }

  const handleSave = () => {
    setDuration(pendingDuration)
    navigate(-1)
  }

  const handleCancel = () => {
    // Don't save changes, just go back
    navigate(-1)
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <button
            onClick={handleCancel}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">←</span>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⏱️</span>
              <h1 className="text-2xl font-bold text-white">Duración</h1>
            </div>
            <p className="text-purple-300 text-sm">Recomendado: ~1 min por jugador</p>
          </div>
        </header>

        {/* Duration options */}
        <main className="space-y-3 mb-8">
          {durations.map((mins) => {
            const isSelected = mins === pendingDuration
            const isRecommended = mins === recommendedDuration

            return (
              <button
                key={mins}
                onClick={() => handleSelect(mins)}
                className={`w-full card-elevated flex items-center justify-between transition-all ${
                  isSelected ? 'ring-2 ring-green-500 bg-green-500/10' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-white text-lg font-semibold">{mins} min</span>
                  {isRecommended && (
                    <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded-full">
                      Recomendado
                    </span>
                  )}
                </div>
                {isSelected && <span className="text-green-500 text-xl">✓</span>}
              </button>
            )
          })}
        </main>

        {/* Footer buttons */}
        <footer className="space-y-3">
          <button
            onClick={handleSave}
            className="btn btn-primary w-full"
          >
            Guardar
          </button>
          <button
            onClick={handleCancel}
            className="btn btn-secondary w-full"
          >
            Cancelar
          </button>
        </footer>
      </div>
    </div>
  )
}
