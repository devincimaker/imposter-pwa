import { useNavigate } from 'react-router-dom'

export default function SetupPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <button className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0">
            <span className="text-xl">⚙️</span>
          </button>
          <div className="flex-1 text-center">
            <div className="text-4xl mb-1">🕵️</div>
            <h1 className="text-3xl font-bold text-white">Impostor</h1>
          </div>
          <button className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0">
            <span className="text-xl">❓</span>
          </button>
        </header>

        {/* Main content */}
        <main className="space-y-4">
          <div className="card">
            <h2 className="text-lg font-semibold text-purple-300 mb-2">Welcome to Impostor!</h2>
            <p className="text-gray-300 text-sm">
              A fun party game where players try to identify the impostor among them.
            </p>
          </div>

          <button
            onClick={() => navigate('/players')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Players</span>
              <span className="text-purple-300 font-semibold">5 →</span>
            </div>
          </button>

          <button
            onClick={() => navigate('/duration')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Duration</span>
              <span className="text-purple-300 font-semibold">5 min →</span>
            </div>
          </button>

          <button
            onClick={() => navigate('/packs')}
            className="card-elevated w-full text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-white">Word Packs</span>
              <span className="text-purple-300 font-semibold">7 Packs →</span>
            </div>
          </button>
        </main>

        {/* Start button */}
        <footer className="mt-8">
          <button
            onClick={() => navigate('/game')}
            className="btn btn-primary w-full text-lg"
          >
            Iniciar Juego
          </button>
        </footer>
      </div>
    </div>
  )
}
