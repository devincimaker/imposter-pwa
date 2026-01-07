import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCustomPacks } from '../store/customPacksStore'
import { useGameConfig } from '../store/gameStore'

const PACK_ICONS = ['📦', '🎮', '🎨', '🎵', '📚', '🌟', '💡', '🔥', '🎯', '🏆', '💎', '🌈']
const MIN_WORDS = 10

export default function CreatePackPage() {
  const navigate = useNavigate()
  const { addPack } = useCustomPacks()
  const { togglePack } = useGameConfig()

  const [packName, setPackName] = useState('')
  const [selectedIcon, setSelectedIcon] = useState('📦')
  const [words, setWords] = useState<string[]>([])
  const [currentWord, setCurrentWord] = useState('')
  const [error, setError] = useState('')

  const handleAddWord = () => {
    const word = currentWord.trim()
    if (!word) return

    if (words.includes(word)) {
      setError('Esta palabra ya existe')
      return
    }

    setWords([...words, word])
    setCurrentWord('')
    setError('')
  }

  const handleRemoveWord = (index: number) => {
    setWords(words.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddWord()
    }
  }

  const handleSave = () => {
    const name = packName.trim()

    if (!name) {
      setError('Ingresa un nombre para el paquete')
      return
    }

    if (words.length < MIN_WORDS) {
      setError(`Necesitas al menos ${MIN_WORDS} palabras`)
      return
    }

    // Create pack and get its ID
    const packId = addPack({
      name,
      icon: selectedIcon,
      words,
    })

    // Auto-select the new pack
    togglePack(packId)

    // Navigate back to packs page
    navigate('/packs')
  }

  const canSave = packName.trim() && words.length >= MIN_WORDS

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-secondary w-11 h-11 flex items-center justify-center rounded-full p-0"
          >
            <span className="text-xl">←</span>
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">Crear Paquete</h1>
            <p className="text-purple-300 text-sm">Mínimo {MIN_WORDS} palabras</p>
          </div>
        </header>

        {/* Form */}
        <main className="flex-1 overflow-y-auto space-y-4 touch-scroll">
          {/* Pack name */}
          <div className="card">
            <label className="text-purple-300 text-sm mb-2 block">Nombre del paquete</label>
            <input
              type="text"
              value={packName}
              onChange={(e) => setPackName(e.target.value)}
              placeholder="Mi paquete personalizado"
              className="w-full px-4 py-3 rounded-xl bg-dark-600 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              maxLength={30}
            />
          </div>

          {/* Icon selector */}
          <div className="card">
            <label className="text-purple-300 text-sm mb-2 block">Icono</label>
            <div className="flex flex-wrap gap-2">
              {PACK_ICONS.map((icon) => (
                <button
                  key={icon}
                  onClick={() => setSelectedIcon(icon)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
                    selectedIcon === icon
                      ? 'bg-purple-600 ring-2 ring-purple-400'
                      : 'bg-dark-600'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Word input */}
          <div className="card">
            <label className="text-purple-300 text-sm mb-2 block">
              Palabras ({words.length}/{MIN_WORDS} mínimo)
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={currentWord}
                onChange={(e) => setCurrentWord(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Añadir palabra..."
                className="flex-1 px-4 py-3 rounded-xl bg-dark-600 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                maxLength={50}
              />
              <button
                onClick={handleAddWord}
                disabled={!currentWord.trim()}
                className="btn btn-primary px-4 disabled:opacity-50"
              >
                +
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-sm mb-3">{error}</p>
            )}

            {/* Word list */}
            {words.length > 0 && (
              <div className="max-h-48 overflow-y-auto space-y-2 touch-scroll">
                {words.map((word, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-dark-600"
                  >
                    <span className="text-white">{word}</span>
                    <button
                      onClick={() => handleRemoveWord(index)}
                      className="text-red-400 hover:text-red-300 text-lg px-2"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}

            {words.length === 0 && (
              <p className="text-gray-500 text-sm text-center py-4">
                Aún no has añadido palabras
              </p>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="pt-4">
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`btn btn-primary w-full ${!canSave ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Crear Paquete ({words.length} palabras)
          </button>
        </footer>
      </div>
    </div>
  )
}
