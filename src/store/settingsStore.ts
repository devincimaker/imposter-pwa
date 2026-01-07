import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Settings {
  soundEnabled: boolean
  vibrationEnabled: boolean
}

interface SettingsActions {
  toggleSound: () => void
  toggleVibration: () => void
  setSound: (enabled: boolean) => void
  setVibration: (enabled: boolean) => void
}

export const useSettings = create<Settings & SettingsActions>()(
  persist(
    (set) => ({
      soundEnabled: true,
      vibrationEnabled: true,

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleVibration: () => set((state) => ({ vibrationEnabled: !state.vibrationEnabled })),
      setSound: (enabled) => set({ soundEnabled: enabled }),
      setVibration: (enabled) => set({ vibrationEnabled: enabled }),
    }),
    {
      name: 'impostor-settings',
    }
  )
)
