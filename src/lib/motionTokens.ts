/**
 * Severius Motion Design System
 * Baseado em lottiefiles/motion-design-skill (arquétipo Premium + Technical Precision)
 * e greensock/gsap-skills.
 */

export const MOTION_DURATIONS = {
  micro: 0.12,      // 120ms — hover, micro-feedback
  quick: 0.22,      // 220ms — botões, toggles, transições de estado
  standard: 0.36,   // 360ms — cards, painéis, acordeão, menu
  dramatic: 0.72,   // 720ms — entradas de capítulo e hero
} as const

export const MOTION_EASING = {
  /** Entrada: desaceleração firme (ease-out) — 80% das animações */
  entrance: [0.22, 1, 0.36, 1] as const,
  /** Saída: aceleração limpa (ease-in) */
  exit: [0.3, 0, 1, 1] as const,
  /** Em tela: simétrica suave (ease-in-out) */
  onScreen: [0.74, 0.03, 0.44, 0.95] as const,
  /** GSAP equivalents */
  gsapEntrance: 'power3.out',
  gsapDramatic: 'expo.out',
  gsapExit: 'power2.in',
  gsapScrub: 'none',
} as const

export const MOTION_SPRING = {
  /** Interações táteis de UI sem overshoot exagerado (overshoot < 3%) */
  tactile: { type: 'spring' as const, stiffness: 360, damping: 28, mass: 0.9 },
  /** Cartões e painéis 3D */
  stage: { type: 'spring' as const, stiffness: 240, damping: 24, mass: 1 },
} as const

export const MOTION_STAGGER = {
  micro: 0.035,
  standard: 0.06,
  maxBudget: 0.4,
} as const
