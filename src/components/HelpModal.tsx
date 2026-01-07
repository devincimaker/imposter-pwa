import type { GamePhase } from '../store/gameStore'

interface HelpModalProps {
  isOpen: boolean
  onClose: () => void
  phase?: GamePhase
}

const helpContent: Record<GamePhase | 'default', { title: string; content: string[] }> = {
  setup: {
    title: 'Configuración',
    content: [
      'Elige cuántos jugadores participan (3-24).',
      'Selecciona la cantidad de impostores.',
      'Activa las pistas para impostores si quieres hacerlo más fácil.',
      'Elige los paquetes de palabras que quieras usar.',
      'Configura la duración del debate.',
    ],
  },
  'card-reveal': {
    title: 'Reparto de cartas',
    content: [
      'Cada jugador debe ver su carta en secreto.',
      'Los civiles verán la palabra secreta.',
      'Los impostores NO conocen la palabra.',
      'Pasa el móvil al siguiente jugador.',
      '¡Recuerda tu rol y tu palabra!',
    ],
  },
  countdown: {
    title: 'Preparación',
    content: [
      'El jugador indicado empezará el debate.',
      'Prepárate para dar pistas sobre la palabra.',
      'Los impostores deben aparentar que la conocen.',
    ],
  },
  discussion: {
    title: 'Debate',
    content: [
      'Por turnos, cada jugador da una pista sobre la palabra.',
      'Las pistas deben ser vagas pero relacionadas.',
      '¡No digas la palabra directamente!',
      'Los impostores intentarán encajar sin conocerla.',
      'Observa quién da pistas sospechosas.',
    ],
  },
  voting: {
    title: 'Votación',
    content: [
      'El grupo debe decidir quién es el impostor.',
      'Discutid quién dio las pistas más sospechosas.',
      'Votad todos juntos por el sospechoso.',
      'Si acertáis, elimináis un impostor.',
      'Si falláis, un civil es eliminado.',
    ],
  },
  result: {
    title: 'Resultado',
    content: [
      'Civiles ganan si eliminan a todos los impostores.',
      'Impostores ganan si igualan o superan a los civiles.',
      'Si quedan impostores, el juego continúa.',
    ],
  },
  default: {
    title: 'Cómo jugar',
    content: [
      'Impostor es un juego de deducción social.',
      'Civiles conocen una palabra secreta.',
      'Impostores no conocen la palabra.',
      'El objetivo es identificar a los impostores.',
      'Los impostores intentan mezclarse.',
    ],
  },
}

export default function HelpModal({ isOpen, onClose, phase }: HelpModalProps) {
  if (!isOpen) return null

  const help = phase ? helpContent[phase] : helpContent.default

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative card w-80 mx-4 max-h-[80vh] overflow-y-auto animate-scale-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span>❓</span> {help.title}
          </h3>
          <button
            onClick={onClose}
            className="btn btn-secondary w-8 h-8 flex items-center justify-center rounded-full p-0 text-sm"
          >
            ✕
          </button>
        </div>

        <ul className="space-y-3">
          {help.content.map((item, index) => (
            <li key={index} className="flex gap-3 text-sm">
              <span className="text-purple-400 font-bold">{index + 1}.</span>
              <span className="text-gray-200">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
