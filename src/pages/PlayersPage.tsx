import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig } from '../store/gameStore'

export default function PlayersPage() {
  const navigate = useNavigate()
  const { players, addPlayer, removePlayer, updatePlayer } = useGameConfig()
  const [newPlayerName, setNewPlayerName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')

  const handleAddPlayer = () => {
    if (newPlayerName.trim() && players.length < 24) {
      addPlayer(newPlayerName.trim())
      setNewPlayerName('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddPlayer()
    }
  }

  const startEditing = (id: string, currentName: string) => {
    setEditingId(id)
    setEditingName(currentName)
  }

  const saveEdit = () => {
    if (editingId && editingName.trim()) {
      updatePlayer(editingId, editingName.trim())
    }
    setEditingId(null)
    setEditingName('')
  }

  const handleEditKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveEdit()
    } else if (e.key === 'Escape') {
      setEditingId(null)
      setEditingName('')
    }
  }

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md flex flex-col h-screen">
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
          <span className="text-6xl font-bold text-white">{players.length}</span>
          <p className="text-purple-300 mt-2">jugadores</p>
        </div>

        {/* Player list */}
        <main className="flex-1 overflow-y-auto space-y-3 mb-4">
          {players.map((player) => (
            <div key={player.id} className="card-elevated flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">👤</span>
              </div>

              {editingId === player.id ? (
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={handleEditKeyPress}
                  autoFocus
                  className="flex-1 bg-dark-600 text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <span className="flex-1 text-white">{player.name}</span>
              )}

              <button
                onClick={() => startEditing(player.id, player.name)}
                className="text-purple-300 p-2 hover:text-purple-200"
              >
                ✏️
              </button>
              <button
                onClick={() => removePlayer(player.id)}
                className="text-red-400 p-2 hover:text-red-300"
                disabled={players.length <= 3}
                style={{ opacity: players.length <= 3 ? 0.3 : 1 }}
              >
                ✕
              </button>
            </div>
          ))}
        </main>

        {/* Add player input */}
        <footer className="flex gap-2 pt-4 border-t border-dark-700">
          <input
            type="text"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Nombre del jugador"
            maxLength={20}
            disabled={players.length >= 24}
            className="flex-1 bg-surface-elevated text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleAddPlayer}
            disabled={!newPlayerName.trim() || players.length >= 24}
            className="btn btn-primary px-4"
          >
            +
          </button>
        </footer>
        {players.length >= 24 && (
          <p className="text-center text-purple-400 text-sm mt-2">Máximo 24 jugadores</p>
        )}
      </div>
    </div>
  )
}
