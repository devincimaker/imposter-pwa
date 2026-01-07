import { useNavigate } from 'react-router-dom'

export default function GamePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">✕</span>
          </button>
          <div className="flex-1 text-center">
            <span className="text-purple-300 text-sm">Ronda 1</span>
          </div>
          <button className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0">
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Game content placeholder */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            <p className="text-purple-300 mb-2">Turno de</p>
            <h2 className="text-3xl font-bold text-white mb-6">Jugador 1</h2>
          </div>

          <div className="card w-full max-w-xs aspect-[3/4] flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl mb-4 block">🎴</span>
              <p className="text-purple-300">Desliza hacia arriba</p>
              <p className="text-purple-300 text-sm">para ver tu carta</p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer>
          <button
            onClick={() => navigate('/results')}
            className="btn btn-primary w-full"
          >
            Jugador siguiente
          </button>
        </footer>
      </div>
    </div>
  )
}
