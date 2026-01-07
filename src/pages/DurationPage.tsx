import { useNavigate } from 'react-router-dom'

const durations = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default function DurationPage() {
  const navigate = useNavigate()
  const selectedDuration = 5

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">←</span>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⏱️</span>
              <h1 className="text-2xl font-bold text-white">Duración</h1>
            </div>
            <p className="text-purple-300 text-sm">Recomendado según el grupo</p>
          </div>
        </header>

        {/* Duration options */}
        <main className="space-y-3 mb-8">
          {durations.map((duration) => {
            const isSelected = duration === selectedDuration
            const isRecommended = duration === 5

            return (
              <button
                key={duration}
                className={`w-full card-elevated flex items-center justify-between ${
                  isSelected ? 'ring-2 ring-green-500 bg-green-500/10' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-white text-lg font-semibold">{duration} min</span>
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
        <footer className="flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary flex-1"
          >
            Cancelar
          </button>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-primary flex-1"
          >
            Guardar
          </button>
        </footer>
      </div>
    </div>
  )
}
