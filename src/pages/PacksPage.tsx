import { useNavigate } from 'react-router-dom'
import { useGameConfig } from '../store/gameStore'
import { useCustomPacks } from '../store/customPacksStore'
import { defaultWordPacks } from '../data/wordPacks'

export default function PacksPage() {
  const navigate = useNavigate()
  const { selectedPackIds, togglePack } = useGameConfig()
  const { customPacks, removePack } = useCustomPacks()

  const allPacks = [...defaultWordPacks, ...customPacks]

  const handleRemoveCustomPack = (packId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    // Deselect if selected
    if (selectedPackIds.includes(packId)) {
      togglePack(packId)
    }
    removePack(packId)
  }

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
          <button
            onClick={() => navigate('/packs/create')}
            className="btn btn-secondary px-3 py-2 text-sm"
          >
            + Crear
          </button>
        </header>

        {/* Pack grid */}
        <main className="grid grid-cols-2 gap-4 mb-8">
          {allPacks.map((pack) => {
            const isSelected = selectedPackIds.includes(pack.id)
            const isCustom = pack.id.startsWith('custom-')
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
                {isCustom && (
                  <button
                    onClick={(e) => handleRemoveCustomPack(pack.id, e)}
                    className="absolute top-2 left-2 text-red-400 hover:text-red-300 text-sm px-1"
                    title="Eliminar paquete"
                  >
                    ✕
                  </button>
                )}
                <span className="text-4xl mb-2">{pack.icon}</span>
                <span className="text-white font-medium text-sm text-center">{pack.name}</span>
                {isCustom && (
                  <span className="text-purple-400 text-xs mt-1">{pack.words.length} palabras</span>
                )}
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
