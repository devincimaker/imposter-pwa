import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
export interface Player {
  id: string
  name: string
}

export interface WordPack {
  id: string
  name: string
  icon: string
  words: string[]
  hints?: Record<string, string> // word -> hint mapping
}

export type GamePhase =
  | 'setup'       // Configuration screens
  | 'card-reveal' // Players viewing their cards
  | 'countdown'   // Pre-discussion countdown
  | 'discussion'  // Timer running, players discussing
  | 'voting'      // Players voting for impostor
  | 'result'      // Round/game result shown

export interface PlayerRole {
  playerId: string
  isImpostor: boolean
  word: string | null  // Secret word (null for impostors without hint)
  hint?: string        // Hint word for impostors (when hint mode on)
}

// Game Configuration Store
interface GameConfig {
  players: Player[]
  duration: number // in minutes
  selectedPackIds: string[]
  impostorCount: number
  hintMode: boolean // Whether impostors get a hint word
}

interface GameConfigActions {
  setPlayers: (players: Player[]) => void
  addPlayer: (name: string) => void
  removePlayer: (id: string) => void
  updatePlayer: (id: string, name: string) => void
  setDuration: (minutes: number) => void
  setSelectedPacks: (packIds: string[]) => void
  togglePack: (packId: string) => void
  setImpostorCount: (count: number) => void
  setHintMode: (enabled: boolean) => void
  resetConfig: () => void
}

const defaultConfig: GameConfig = {
  players: [
    { id: '1', name: 'Jugador 1' },
    { id: '2', name: 'Jugador 2' },
    { id: '3', name: 'Jugador 3' },
    { id: '4', name: 'Jugador 4' },
    { id: '5', name: 'Jugador 5' },
  ],
  duration: 5,
  selectedPackIds: ['animals', 'anime', 'movies', 'food', 'sports', 'school', 'fantasy'],
  impostorCount: 1,
  hintMode: false,
}

export const useGameConfig = create<GameConfig & GameConfigActions>()(
  persist(
    (set) => ({
      ...defaultConfig,

      setPlayers: (players) => set({ players }),

      addPlayer: (name) => set((state) => {
        if (state.players.length >= 24) return state
        const id = Date.now().toString()
        return { players: [...state.players, { id, name }] }
      }),

      removePlayer: (id) => set((state) => {
        if (state.players.length <= 3) return state
        return { players: state.players.filter(p => p.id !== id) }
      }),

      updatePlayer: (id, name) => set((state) => ({
        players: state.players.map(p => p.id === id ? { ...p, name } : p)
      })),

      setDuration: (duration) => set({ duration }),

      setSelectedPacks: (selectedPackIds) => set({ selectedPackIds }),

      togglePack: (packId) => set((state) => {
        const isSelected = state.selectedPackIds.includes(packId)
        if (isSelected && state.selectedPackIds.length <= 1) return state // Keep at least one
        return {
          selectedPackIds: isSelected
            ? state.selectedPackIds.filter(id => id !== packId)
            : [...state.selectedPackIds, packId]
        }
      }),

      setImpostorCount: (impostorCount) => set({ impostorCount }),

      setHintMode: (hintMode) => set({ hintMode }),

      resetConfig: () => set(defaultConfig),
    }),
    {
      name: 'impostor-game-config',
      // Only persist players - other settings reset each session
      partialize: (state) => ({ players: state.players }),
    }
  )
)

// Game Session Store
interface GameSession {
  isActive: boolean
  phase: GamePhase
  secretWord: string | null
  playerRoles: PlayerRole[]
  currentPlayerIndex: number
  eliminatedPlayerIds: string[]
  roundNumber: number
  firstPlayerIndex: number // Who speaks first in discussion
}

interface GameSessionActions {
  startGame: (roles: PlayerRole[], secretWord: string, firstPlayerIndex: number) => void
  setPhase: (phase: GamePhase) => void
  nextPlayer: () => void
  eliminatePlayer: (playerId: string) => void
  nextRound: () => void
  endGame: () => void
  resetSession: () => void
}

const defaultSession: GameSession = {
  isActive: false,
  phase: 'setup',
  secretWord: null,
  playerRoles: [],
  currentPlayerIndex: 0,
  eliminatedPlayerIds: [],
  roundNumber: 1,
  firstPlayerIndex: 0,
}

export const useGameSession = create<GameSession & GameSessionActions>((set) => ({
  ...defaultSession,

  startGame: (playerRoles, secretWord, firstPlayerIndex) => set({
    isActive: true,
    phase: 'card-reveal',
    secretWord,
    playerRoles,
    currentPlayerIndex: 0,
    eliminatedPlayerIds: [],
    roundNumber: 1,
    firstPlayerIndex,
  }),

  setPhase: (phase) => set({ phase }),

  nextPlayer: () => set((state) => ({
    currentPlayerIndex: state.currentPlayerIndex + 1
  })),

  eliminatePlayer: (playerId) => set((state) => ({
    eliminatedPlayerIds: [...state.eliminatedPlayerIds, playerId]
  })),

  nextRound: () => set((state) => ({
    roundNumber: state.roundNumber + 1,
    phase: 'discussion'
  })),

  endGame: () => set({
    isActive: false,
    phase: 'result'
  }),

  resetSession: () => set(defaultSession),
}))

// Helper hooks
export const useActivePlayers = () => {
  const players = useGameConfig(state => state.players)
  const eliminatedIds = useGameSession(state => state.eliminatedPlayerIds)
  return players.filter(p => !eliminatedIds.includes(p.id))
}

export const useCurrentPlayer = () => {
  const players = useGameConfig(state => state.players)
  const currentIndex = useGameSession(state => state.currentPlayerIndex)
  return players[currentIndex] || null
}

export const useCurrentPlayerRole = () => {
  const currentPlayer = useCurrentPlayer()
  const roles = useGameSession(state => state.playerRoles)
  if (!currentPlayer) return null
  return roles.find(r => r.playerId === currentPlayer.id) || null
}

export const useRemainingImpostors = () => {
  const roles = useGameSession(state => state.playerRoles)
  const eliminatedIds = useGameSession(state => state.eliminatedPlayerIds)
  return roles.filter(r => r.isImpostor && !eliminatedIds.includes(r.playerId)).length
}

export const useRemainingCivilians = () => {
  const roles = useGameSession(state => state.playerRoles)
  const eliminatedIds = useGameSession(state => state.eliminatedPlayerIds)
  return roles.filter(r => !r.isImpostor && !eliminatedIds.includes(r.playerId)).length
}
