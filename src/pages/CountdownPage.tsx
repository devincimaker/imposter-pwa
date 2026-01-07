import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameConfig, useGameSession } from '../store/gameStore'

export default function CountdownPage() {
  const navigate = useNavigate()
  const { players } = useGameConfig()
  const { firstPlayerIndex, setPhase } = useGameSession()
  const [count, setCount] = useState(3)

  const firstPlayer = players[firstPlayerIndex] || players[0]

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      // Countdown finished, go to discussion
      setPhase('discussion')
      navigate('/game/discussion')
    }
  }, [count, navigate, setPhase])

  return (
    <div className="min-h-screen gradient-purple-radial safe-top safe-bottom">
      <div className="container mx-auto px-4 py-8 max-w-md h-screen flex flex-col items-center justify-center">
        <div className="text-center">
          <p className="text-purple-300 text-xl mb-4">{firstPlayer?.name} empieza</p>
          <p className="text-white text-2xl font-semibold mb-8">¡Prepárate!</p>

          <div className="w-32 h-32 rounded-full bg-surface flex items-center justify-center mx-auto">
            <span className="text-7xl font-bold text-white">{count}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
