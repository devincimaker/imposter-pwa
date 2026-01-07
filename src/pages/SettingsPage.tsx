import { useNavigate } from 'react-router-dom'
import { useSettings } from '../store/settingsStore'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { soundEnabled, vibrationEnabled, toggleSound, toggleVibration } = useSettings()

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <header className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">←</span>
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-2xl font-bold text-white">Ajustes</h1>
          </div>
          <div className="w-11" />
        </header>

        {/* Settings */}
        <main className="space-y-4">
          {/* Sound toggle */}
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔊</span>
                  <span className="text-white font-medium">Sonido</span>
                </div>
                <p className="text-xs text-purple-400 mt-1 ml-9">
                  Efectos de sonido durante el juego
                </p>
              </div>
              <button
                onClick={toggleSound}
                className={`w-14 h-8 rounded-full transition-colors ${soundEnabled ? 'bg-green-500' : 'bg-dark-600'}`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-transform mx-1 ${soundEnabled ? 'translate-x-6' : ''}`} />
              </button>
            </div>
          </div>

          {/* Vibration toggle */}
          <div className="card-elevated">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📳</span>
                  <span className="text-white font-medium">Vibración</span>
                </div>
                <p className="text-xs text-purple-400 mt-1 ml-9">
                  Respuesta háptica en acciones
                </p>
              </div>
              <button
                onClick={toggleVibration}
                className={`w-14 h-8 rounded-full transition-colors ${vibrationEnabled ? 'bg-green-500' : 'bg-dark-600'}`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-transform mx-1 ${vibrationEnabled ? 'translate-x-6' : ''}`} />
              </button>
            </div>
          </div>

          {/* Language (future) */}
          <div className="card-elevated opacity-50">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  <span className="text-white font-medium">Idioma</span>
                </div>
                <p className="text-xs text-purple-400 mt-1 ml-9">
                  Próximamente
                </p>
              </div>
              <span className="text-purple-300 font-semibold">Español</span>
            </div>
          </div>

          {/* About section */}
          <div className="card mt-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="text-xl">ℹ️</span>
              Acerca de
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-purple-300">Versión</span>
                <span className="text-white">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-300">Desarrollado por</span>
                <span className="text-white">Impostor Team</span>
              </div>
            </div>
            <p className="text-gray-400 text-xs mt-4 text-center">
              Impostor es un juego de deducción social inspirado en juegos clásicos de fiesta.
              Perfecto para reuniones con amigos y familia.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
