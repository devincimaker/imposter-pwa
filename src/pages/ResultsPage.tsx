import { useNavigate } from 'react-router-dom'

export default function ResultsPage() {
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
            <span className="text-purple-300 text-sm">Resultados</span>
          </div>
          <div className="w-11" /> {/* Spacer */}
        </header>

        {/* Results content placeholder */}
        <main className="flex-1 flex flex-col items-center justify-center">
          <div className="text-center mb-8">
            <span className="text-8xl mb-6 block">🎉</span>
            <h2 className="text-3xl font-bold text-white mb-2">
              ¡Victoria!
            </h2>
            <p className="text-purple-300">Ganan los Civiles</p>
          </div>

          <div className="card w-full">
            <h3 className="text-lg font-semibold text-white mb-4">Resumen del juego</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-purple-300">Palabra secreta:</span>
                <span className="text-white font-medium">Pizza</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-300">Impostores:</span>
                <span className="text-red-400 font-medium">Jugador 3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-300">Rondas jugadas:</span>
                <span className="text-white font-medium">2</span>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer>
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary w-full"
          >
            Nuevo Juego
          </button>
        </footer>
      </div>
    </div>
  )
}
