# Agent Learnings - Impostor PWA

## Project Setup

### Tailwind CSS v4 with Vite
- Use `@tailwindcss/vite` plugin instead of PostCSS configuration
- Theme customization done via `@theme` directive in CSS, not `tailwind.config.js`
- Avoid `@apply` with self-referential classes (e.g., don't use `.btn` inside `.btn-primary`)
- Custom CSS properties work well for semantic color tokens

### PWA Configuration
- `vite-plugin-pwa` handles manifest and service worker generation
- SVG icons work for PWA manifest with `type: "image/svg+xml"`
- Service worker auto-updates with `registerType: 'autoUpdate'`

### Mobile-First Design
- Use CSS custom properties for theme colors
- Safe area insets via `env(safe-area-inset-*)` for notched devices
- Minimum touch target: 44px x 44px
- `touch-action: manipulation` prevents double-tap zoom

## File Structure
```
src/
  App.tsx         - Router setup and app shell
  main.tsx        - React entry point
  index.css       - Tailwind + custom theme
  vite-env.d.ts   - Vite type declarations
  pages/          - Route components
    SetupPage.tsx   - Home/setup screen
    PlayersPage.tsx - Player configuration
    DurationPage.tsx- Timer duration selection
    PacksPage.tsx   - Word pack selection
    GamePage.tsx    - Active game screen
    ResultsPage.tsx - Game results
  store/          - Zustand state management
    gameStore.ts    - Game config + session stores
  data/           - Static data
    wordPacks.ts    - 8 word packs with 30+ words each
  utils/          - Utility functions
    gameLogic.ts    - Game init, role assignment, vote processing
  components/     - Reusable UI components
public/
  icons/          - PWA icons (SVG)
  favicon.svg     - Browser tab icon
  robots.txt      - SEO configuration
```

## Routing
- Uses react-router-dom v7 with BrowserRouter
- Routes: `/` (setup), `/players`, `/duration`, `/packs`, `/game`, `/results`
- Unknown routes redirect to `/` (setup)
- Back button uses `navigate(-1)` for history-based navigation
- RouteGuard component can be enhanced to protect game routes

## State Management (Zustand)
- Two stores: `useGameConfig` (configuration) and `useGameSession` (active game)
- Config store: players, duration, selectedPackIds, impostorCount, hintMode
- Session store: phase, roles, currentPlayerIndex, eliminatedPlayers
- Helper hooks: `useCurrentPlayer`, `useRemainingImpostors`, etc.
- Reset functionality via `resetSession()` and `resetConfig()`

## Game Logic
- `initializeGame()` handles: shuffle players, assign roles, pick secret word
- Fisher-Yates shuffle for randomization
- Impostors selected by random index from shuffled list
- `processVote()` handles win condition checks after each vote

## Color Palette
- Primary: Purple shades (#6b21a8 base)
- CTA: Green shades (#22c55e base)
- Dark backgrounds: Custom dark-* colors (#0f0a1a to #3b2252)
- Civilian role: Blue (#3b82f6)
- Impostor role: Red (#ef4444)

## Game Flow Pages
- CountdownPage: 3-2-1 countdown with first player announcement
- DiscussionPage: Circular SVG timer with countdown
- VotingPage: 2-column player grid selection
- RoundResultPage: Shows vote outcome (impostor caught vs civilian eliminated)
- ResultsPage: Final game outcome with winner

## SVG Timer Pattern
```tsx
// Circular countdown timer using SVG stroke-dasharray
const circumference = 2 * Math.PI * 120 // radius = 120
const progress = timeRemaining / totalTime
const strokeDashoffset = circumference * (1 - progress)

<circle
  r="120"
  cx="150"
  cy="150"
  strokeDasharray={circumference}
  strokeDashoffset={strokeDashoffset}
  transform="rotate(-90 150 150)"
/>
```

## Navigation Between Game Phases
- `/game` → Card reveal flow
- `/game/countdown` → 3-2-1 countdown
- `/game/discussion` → Timer countdown
- `/game/voting` → Player selection
- `/game/result` → Round outcome (continue or final)
- `/results` → Final game results

## Mobile Touch Optimizations
- 44px minimum touch targets on all interactive elements
- `touch-action: manipulation` prevents double-tap zoom
- `-webkit-overflow-scrolling: touch` for iOS scroll momentum
- `overscroll-behavior-y: contain` prevents pull-to-refresh
- `:active` states alongside `:hover` for touch feedback
- `.touch-scroll` class for scrollable containers
- `.card-interactive` for tappable card elements

## State Persistence
- Zustand `persist` middleware for localStorage
- Only player names persist between sessions
- Other config (duration, packs) resets each time
- Storage key: `impostor-game-config`

## Modal/Dialog Pattern
- Component with `isOpen` and `onClose` props
- Fixed positioning with backdrop click to dismiss
- Uses `resetSession()` before navigation on confirm

## CSS Animations
- Keyframe animations in `src/index.css`
- Utility classes: `.animate-fade-in`, `.animate-bounce-in`, `.animate-countdown-pop`
- Delay classes: `.delay-100` through `.delay-500`
- Use `key` prop to re-trigger animations (e.g., countdown number)
- `.page-enter` for page transition fade-in

## Help Modal Pattern
- `HelpModal` component with `phase` prop for context-sensitive help
- `helpContent` object maps GamePhase to title + content array
- Reused across GamePage, DiscussionPage, VotingPage

## Screen Wake Lock API
- `useWakeLock(enabled)` hook in `src/hooks/useWakeLock.ts`
- Keeps screen on during active gameplay phases
- Auto-reacquires lock on visibility change (tab switch)
- Gracefully handles unsupported browsers
- Release lock in useEffect cleanup

## Sound Effects (Web Audio API)
- `src/utils/audio.ts` - Web Audio API sound generator
- No external audio files - sounds generated programmatically
- `sounds` object with methods: countdownBeep, countdownGo, timerEnd, victory, defeat, etc.
- `haptics` object wraps Vibration API: tap, medium, strong, success, error, alert
- `useFeedback` hook in `src/hooks/useFeedback.ts` respects user settings
- Settings stored in `src/store/settingsStore.ts` with persistence

## Settings Screen
- `src/pages/SettingsPage.tsx` - Accessible via gear icon on setup screen
- Sound and vibration toggle switches
- Language placeholder (grayed out for future)
- About/credits section with version info
- Uses same toggle switch pattern as hint mode

## Custom Word Packs
- `src/store/customPacksStore.ts` - Zustand store with persistence
- `src/pages/CreatePackPage.tsx` - Pack creator with name, icon, word list
- Minimum 10 words required per pack
- Custom packs auto-selected after creation
- `getRandomWord()` accepts custom packs array parameter
- Pack IDs prefixed with `custom-` to distinguish from defaults

## useEffect Transition Guard Pattern
- When useEffect triggers navigation/state changes at end of countdown, use a ref guard
- Problem: `setPhase()` causes re-render, count still 0, else branch runs again → infinite loop
- Solution: `const hasTransitioned = useRef(false)` + check `!hasTransitioned.current` before transition
- Set `hasTransitioned.current = true` before calling `setPhase` and `navigate`
- Pattern applies to any useEffect that runs side-effects at a terminal condition

## Swipe-and-Hold Card Reveal Pattern
- Uses touch events (touchstart, touchmove, touchend) + mouse events for desktop
- Track drag offset with useState, drag start position with useRef
- Cover card translates up with `transform: translateY(-${offset}px)`
- On release (touchend/mouseup), reset dragOffset to 0 (cover drops back)
- Separate state: `hasSeenCard` persists after reveal, `cardRevealed` resets on release
- Use `touch-none` class to prevent browser scroll during drag
- Calculate delta as `startY - currentY` (positive when dragging up)
- Threshold (~100px) determines when card is considered "revealed"
