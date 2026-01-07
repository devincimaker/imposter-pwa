import type { Player, PlayerRole, WordPack } from '../store/gameStore'
import { getRandomWord } from '../data/wordPacks'

// Fisher-Yates shuffle algorithm
function shuffle<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export interface GameInitResult {
  playerRoles: PlayerRole[]
  secretWord: string
  shuffledPlayers: Player[]
  firstPlayerIndex: number
}

export function initializeGame(
  players: Player[],
  selectedPackIds: string[],
  impostorCount: number,
  hintMode: boolean,
  customPacks: WordPack[] = []
): GameInitResult | null {
  // Validate inputs
  if (players.length < 3) return null
  if (selectedPackIds.length === 0) return null
  if (impostorCount < 1 || impostorCount >= players.length) return null

  // Get random word from selected packs (including custom)
  const wordResult = getRandomWord(selectedPackIds, customPacks)
  if (!wordResult) return null

  const { word: secretWord, hint } = wordResult

  // Shuffle players for reveal order
  const shuffledPlayers = shuffle(players)

  // Randomly select impostor indices
  const playerIndices = shuffledPlayers.map((_, i) => i)
  const shuffledIndices = shuffle(playerIndices)
  const impostorIndices = new Set(shuffledIndices.slice(0, impostorCount))

  // Create role assignments
  const playerRoles: PlayerRole[] = shuffledPlayers.map((player, index) => {
    const isImpostor = impostorIndices.has(index)
    return {
      playerId: player.id,
      isImpostor,
      word: isImpostor ? null : secretWord,
      hint: isImpostor && hintMode ? hint : undefined
    }
  })

  // Random first player for discussion
  const firstPlayerIndex = Math.floor(Math.random() * shuffledPlayers.length)

  return {
    playerRoles,
    secretWord,
    shuffledPlayers,
    firstPlayerIndex
  }
}

// Check win conditions after a vote
export interface VoteResult {
  eliminatedPlayer: Player
  wasImpostor: boolean
  gameOver: boolean
  civiliansWin: boolean | null // null if game not over
  remainingImpostors: number
  remainingCivilians: number
}

export function processVote(
  votedPlayerId: string,
  players: Player[],
  playerRoles: PlayerRole[],
  eliminatedPlayerIds: string[]
): VoteResult {
  const votedRole = playerRoles.find(r => r.playerId === votedPlayerId)
  const votedPlayer = players.find(p => p.id === votedPlayerId)!
  const wasImpostor = votedRole?.isImpostor || false

  // Add to eliminated
  const newEliminatedIds = [...eliminatedPlayerIds, votedPlayerId]

  // Count remaining
  const remainingImpostors = playerRoles.filter(
    r => r.isImpostor && !newEliminatedIds.includes(r.playerId)
  ).length

  const remainingCivilians = playerRoles.filter(
    r => !r.isImpostor && !newEliminatedIds.includes(r.playerId)
  ).length

  // Check win conditions
  let gameOver = false
  let civiliansWin: boolean | null = null

  if (remainingImpostors === 0) {
    // All impostors eliminated - civilians win
    gameOver = true
    civiliansWin = true
  } else if (remainingCivilians <= remainingImpostors) {
    // Impostors equal or outnumber civilians - impostors win
    gameOver = true
    civiliansWin = false
  }

  return {
    eliminatedPlayer: votedPlayer,
    wasImpostor,
    gameOver,
    civiliansWin,
    remainingImpostors,
    remainingCivilians
  }
}
