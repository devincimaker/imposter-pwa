import { useNavigate } from 'react-router-dom'
import { useGameConfig } from '../store/gameStore'

// Available word packs (data will be expanded in US-020)
const availablePacks = [
  { id: 'animals', name: 'Animales', icon: '🐾' },
  { id: 'anime', name: 'Anime', icon: '🎌' },
  { id: 'movies', name: 'Películas', icon: '🎬' },
  { id: 'food', name: 'Comida', icon: '🍕' },
  { id: 'health', name: 'Salud', icon: '🏥' },
  { id: 'sports', name: 'Deportes', icon: '⚽' },
  { id: 'school', name: 'Escuela', icon: '📚' },
  { id: 'fantasy', name: 'Fantasía', icon: '🧙' },
]

export default function PacksPage() {
  const navigate = useNavigate()
  const { selectedPackIds, togglePack } = useGameConfig()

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
            <h1 className="text-2xl font-bold text-white">Seleccionar Paquetes</h1>
            <p className="text-purple-300 text-sm">¡Elige tus temas favoritos!</p>
          </div>
          <button className="btn btn-secondary px-3 py-2 text-sm">
            + Crear
          </button>
        </header>

        {/* Pack grid */}
        <main className="grid grid-cols-2 gap-4 mb-8">
          {availablePacks.map((pack) => {
            const isSelected = selectedPackIds.includes(pack.id)
            return (
              <button
                key={pack.id}
                onClick={() => togglePack(pack.id)}
                className={`card-elevated flex flex-col items-center py-6 relative transition-all ${
                  isSelected ? 'ring-2 ring-green-500 bg-green-500/10' : ''
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2 right-2 text-green-500 text-xl">✓</span>
                )}
                <span className="text-4xl mb-2">{pack.icon}</span>
                <span className="text-white font-medium">{pack.name}</span>
              </button>
            )
          })}
        </main>

        {/* Footer */}
        <footer>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-primary w-full"
          >
            Guardar ({selectedPackIds.length} paquetes)
          </button>
          {selectedPackIds.length === 0 && (
            <p className="text-center text-red-400 text-sm mt-2">
              Selecciona al menos 1 paquete
            </p>
          )}
        </footer>
      </div>
    </div>
  )
}
