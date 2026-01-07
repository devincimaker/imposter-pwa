import { useCallback } from 'react'
import { useSettings } from '../store/settingsStore'
import { sounds, haptics } from '../utils/audio'

// Hook that provides sound and haptic feedback respecting user settings
export function useFeedback() {
  const soundEnabled = useSettings((state) => state.soundEnabled)
  const vibrationEnabled = useSettings((state) => state.vibrationEnabled)

  const playSound = useCallback(
    (soundName: keyof typeof sounds, ...args: Parameters<typeof sounds[typeof soundName]>) => {
      if (soundEnabled) {
        // @ts-expect-error - TypeScript can't infer the specific function signature
        sounds[soundName](...args)
      }
    },
    [soundEnabled]
  )

  const vibrate = useCallback(
    (pattern: keyof typeof haptics) => {
      if (vibrationEnabled) {
        haptics[pattern]()
      }
    },
    [vibrationEnabled]
  )

  // Combined feedback helpers
  const feedback = {
    // Countdown beep with vibration
    countdown: useCallback(
      (number: 3 | 2 | 1) => {
        if (soundEnabled) sounds.countdownBeep(number)
        if (vibrationEnabled) haptics.tap()
      },
      [soundEnabled, vibrationEnabled]
    ),

    // Countdown finish
    go: useCallback(() => {
      if (soundEnabled) sounds.countdownGo()
      if (vibrationEnabled) haptics.medium()
    }, [soundEnabled, vibrationEnabled]),

    // Timer ended
    timerEnd: useCallback(() => {
      if (soundEnabled) sounds.timerEnd()
      if (vibrationEnabled) haptics.alert()
    }, [soundEnabled, vibrationEnabled]),

    // Button tap
    tap: useCallback(() => {
      if (soundEnabled) sounds.tap()
      if (vibrationEnabled) haptics.tap()
    }, [soundEnabled, vibrationEnabled]),

    // Card revealed
    reveal: useCallback(() => {
      if (soundEnabled) sounds.reveal()
      if (vibrationEnabled) haptics.medium()
    }, [soundEnabled, vibrationEnabled]),

    // Vote confirmed
    vote: useCallback(() => {
      if (soundEnabled) sounds.voteConfirm()
      if (vibrationEnabled) haptics.medium()
    }, [soundEnabled, vibrationEnabled]),

    // Impostor caught
    caught: useCallback(() => {
      if (soundEnabled) sounds.caught()
      if (vibrationEnabled) haptics.success()
    }, [soundEnabled, vibrationEnabled]),

    // Wrong vote
    wrongVote: useCallback(() => {
      if (soundEnabled) sounds.wrongVote()
      if (vibrationEnabled) haptics.error()
    }, [soundEnabled, vibrationEnabled]),

    // Victory
    victory: useCallback(() => {
      if (soundEnabled) sounds.victory()
      if (vibrationEnabled) haptics.success()
    }, [soundEnabled, vibrationEnabled]),

    // Defeat
    defeat: useCallback(() => {
      if (soundEnabled) sounds.defeat()
      if (vibrationEnabled) haptics.error()
    }, [soundEnabled, vibrationEnabled]),
  }

  return { playSound, vibrate, feedback }
}
