import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WordPack } from './gameStore'

interface CustomPacksState {
  customPacks: WordPack[]
}

interface CustomPacksActions {
  addPack: (pack: Omit<WordPack, 'id'>) => string
  removePack: (packId: string) => void
  updatePack: (packId: string, pack: Partial<Omit<WordPack, 'id'>>) => void
}

export const useCustomPacks = create<CustomPacksState & CustomPacksActions>()(
  persist(
    (set) => ({
      customPacks: [],

      addPack: (pack) => {
        const id = `custom-${Date.now()}`
        const newPack: WordPack = { ...pack, id }
        set((state) => ({
          customPacks: [...state.customPacks, newPack]
        }))
        return id
      },

      removePack: (packId) => {
        set((state) => ({
          customPacks: state.customPacks.filter(p => p.id !== packId)
        }))
      },

      updatePack: (packId, updates) => {
        set((state) => ({
          customPacks: state.customPacks.map(p =>
            p.id === packId ? { ...p, ...updates } : p
          )
        }))
      },
    }),
    {
      name: 'impostor-custom-packs',
    }
  )
)
