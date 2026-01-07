// Web Audio API sound generator
// Generates sounds programmatically - no audio files needed

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null

  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    } catch {
      console.log('Web Audio API not supported')
      return null
    }
  }

  // Resume if suspended (autoplay policy)
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }

  return audioContext
}

type OscillatorType = 'sine' | 'square' | 'sawtooth' | 'triangle'

interface ToneOptions {
  frequency: number
  duration: number
  type?: OscillatorType
  volume?: number
  rampDown?: boolean
}

function playTone({ frequency, duration, type = 'sine', volume = 0.3, rampDown = true }: ToneOptions) {
  const ctx = getAudioContext()
  if (!ctx) return

  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

  gainNode.gain.setValueAtTime(volume, ctx.currentTime)
  if (rampDown) {
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
  }

  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + duration)
}

// Sound effects
export const sounds = {
  // Countdown beeps: 3, 2, 1
  countdownBeep: (number: 3 | 2 | 1) => {
    // Higher pitch for lower numbers
    const frequencies = { 3: 440, 2: 523, 1: 659 }
    playTone({ frequency: frequencies[number], duration: 0.15, type: 'sine', volume: 0.4 })
  },

  // Final "go" sound
  countdownGo: () => {
    // Two-tone ascending
    playTone({ frequency: 784, duration: 0.1, type: 'sine', volume: 0.4 })
    setTimeout(() => {
      playTone({ frequency: 1047, duration: 0.2, type: 'sine', volume: 0.4 })
    }, 100)
  },

  // Timer end alert
  timerEnd: () => {
    // Urgent double beep
    playTone({ frequency: 880, duration: 0.15, type: 'square', volume: 0.3 })
    setTimeout(() => {
      playTone({ frequency: 880, duration: 0.15, type: 'square', volume: 0.3 })
    }, 200)
  },

  // Victory sound (civilians win)
  victory: () => {
    // Ascending fanfare
    const notes = [523, 659, 784, 1047] // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => {
        playTone({ frequency: freq, duration: 0.2, type: 'sine', volume: 0.35 })
      }, i * 120)
    })
  },

  // Defeat sound (impostors win)
  defeat: () => {
    // Descending minor
    const notes = [440, 349, 294] // A4, F4, D4
    notes.forEach((freq, i) => {
      setTimeout(() => {
        playTone({ frequency: freq, duration: 0.25, type: 'triangle', volume: 0.3 })
      }, i * 200)
    })
  },

  // Button tap feedback
  tap: () => {
    playTone({ frequency: 600, duration: 0.05, type: 'sine', volume: 0.15, rampDown: false })
  },

  // Card reveal
  reveal: () => {
    playTone({ frequency: 800, duration: 0.1, type: 'sine', volume: 0.25 })
  },

  // Vote confirmed
  voteConfirm: () => {
    playTone({ frequency: 500, duration: 0.08, type: 'sine', volume: 0.3 })
    setTimeout(() => {
      playTone({ frequency: 700, duration: 0.12, type: 'sine', volume: 0.3 })
    }, 80)
  },

  // Impostor caught
  caught: () => {
    // Dramatic reveal
    playTone({ frequency: 330, duration: 0.3, type: 'sawtooth', volume: 0.2 })
    setTimeout(() => {
      playTone({ frequency: 440, duration: 0.4, type: 'sine', volume: 0.3 })
    }, 250)
  },

  // Wrong vote (civilian eliminated)
  wrongVote: () => {
    // Error buzzer
    playTone({ frequency: 200, duration: 0.3, type: 'sawtooth', volume: 0.25 })
  },
}

// Haptic feedback using Vibration API
export const haptics = {
  // Light tap
  tap: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(10)
    }
  },

  // Medium feedback
  medium: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(25)
    }
  },

  // Strong feedback
  strong: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50)
    }
  },

  // Success pattern
  success: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([30, 50, 30])
    }
  },

  // Error pattern
  error: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([50, 30, 50, 30, 50])
    }
  },

  // Alert pattern (timer end)
  alert: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([100, 50, 100])
    }
  },
}
