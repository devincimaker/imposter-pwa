import { useEffect, useRef } from 'react'

/**
 * Hook to keep the screen awake during active gameplay.
 * Uses the Screen Wake Lock API where supported.
 */
export function useWakeLock(enabled: boolean = true) {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null)

  useEffect(() => {
    if (!enabled) return

    // Check if Wake Lock API is supported
    if (!('wakeLock' in navigator)) {
      console.log('Wake Lock API not supported')
      return
    }

    async function requestWakeLock() {
      try {
        wakeLockRef.current = await navigator.wakeLock.request('screen')
        console.log('Wake Lock acquired')

        // Re-acquire wake lock if page becomes visible again
        wakeLockRef.current.addEventListener('release', () => {
          console.log('Wake Lock released')
        })
      } catch (err) {
        console.log('Wake Lock request failed:', err)
      }
    }

    // Request wake lock when component mounts
    requestWakeLock()

    // Handle visibility change - re-acquire when page becomes visible
    const handleVisibilityChange = async () => {
      if (document.visibilityState === 'visible' && wakeLockRef.current === null) {
        await requestWakeLock()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup: release wake lock and remove listener
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (wakeLockRef.current) {
        wakeLockRef.current.release()
        wakeLockRef.current = null
      }
    }
  }, [enabled])
}
