import { useNavigate } from 'react-router-dom'

export default function PlayersPage() {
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
            <h1 className="text-2xl font-bold text-white">Añadir jugadores</h1>
            <p className="text-purple-300 text-sm">3-24 jugadores</p>
          </div>
        </header>

        {/* Player count */}
        <div className="text-center mb-6">
          <span className="text-6xl font-bold text-white">5</span>
          <p className="text-purple-300 mt-2">jugadores</p>
        </div>

        {/* Player list placeholder */}
        <main className="space-y-3 mb-8">
          {['Jugador 1', 'Jugador 2', 'Jugador 3', 'Jugador 4', 'Jugador 5'].map((name, i) => (
            <div key={i} className="card-elevated flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                <span className="text-white text-lg">👤</span>
              </div>
              <span className="flex-1 text-white">{name}</span>
              <button className="text-purple-300 p-2">✏️</button>
              <button className="text-red-400 p-2">✕</button>
            </div>
          ))}
        </main>

        {/* Add player input */}
        <footer className="flex gap-2">
          <input
            type="text"
            placeholder="Nombre del jugador"
            className="flex-1 bg-surface-elevated text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button className="btn btn-primary px-4">+</button>
        </footer>
      </div>
    </div>
  )
}
