import { useNavigate } from 'react-router-dom'

const packs = [
  { id: 'animals', name: 'Animales', icon: '🐾', selected: true },
  { id: 'anime', name: 'Anime', icon: '🎌', selected: true },
  { id: 'movies', name: 'Películas', icon: '🎬', selected: true },
  { id: 'food', name: 'Comida', icon: '🍕', selected: true },
  { id: 'health', name: 'Salud', icon: '🏥', selected: false },
  { id: 'sports', name: 'Deportes', icon: '⚽', selected: true },
  { id: 'school', name: 'Escuela', icon: '📚', selected: true },
  { id: 'fantasy', name: 'Fantasía', icon: '🧙', selected: true },
]

export default function PacksPage() {
  const navigate = useNavigate()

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
          {packs.map((pack) => (
            <button
              key={pack.id}
              className={`card-elevated flex flex-col items-center py-6 relative ${
                pack.selected ? 'ring-2 ring-green-500 bg-green-500/10' : ''
              }`}
            >
              {pack.selected && (
                <span className="absolute top-2 right-2 text-green-500 text-xl">✓</span>
              )}
              <span className="text-4xl mb-2">{pack.icon}</span>
              <span className="text-white font-medium">{pack.name}</span>
            </button>
          ))}
        </main>

        {/* Footer */}
        <footer>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-primary w-full"
          >
            Guardar ({packs.filter(p => p.selected).length} paquetes)
          </button>
        </footer>
      </div>
    </div>
  )
}
