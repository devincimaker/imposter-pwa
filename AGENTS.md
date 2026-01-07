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
  App.tsx         - Main app component
  main.tsx        - React entry point
  index.css       - Tailwind + custom theme
  vite-env.d.ts   - Vite type declarations
public/
  icons/          - PWA icons (SVG)
  favicon.svg     - Browser tab icon
  robots.txt      - SEO configuration
```

## Color Palette
- Primary: Purple shades (#6b21a8 base)
- CTA: Green shades (#22c55e base)
- Dark backgrounds: Custom dark-* colors (#0f0a1a to #3b2252)
- Civilian role: Blue (#3b82f6)
- Impostor role: Red (#ef4444)
