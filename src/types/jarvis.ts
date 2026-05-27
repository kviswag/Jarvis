// ─────────────────────────────────────────────
// /types/jarvis.ts  →  SET UP TOGETHER IN HOUR 1
// ─────────────────────────────────────────────

export type SectionId =
  | 'hero'
  | 'systems'
  | 'capabilities'
  | 'analytics'
  | 'interface'
  | 'contact'

export type AlertType = 'info' | 'warning' | 'critical'

export type SystemStatus =
  | 'ONLINE'
  | 'OFFLINE'
  | 'STANDBY'
  | 'LEARNING'
  | 'CALIBRATING'
  | 'WARNING'
  | 'OPTIMAL'

export interface Alert {
  id: string
  type: AlertType
  message: string
  timestamp: number
  autoDismiss: boolean
  duration?: number
}

export interface SystemMetric {
  id: string
  name: string
  systemId: string
  value: number
  status: SystemStatus
  history: number[]
  lastUpdated: number
}

export interface CanvasEvent {
  type: 'click' | 'hover' | 'leave'
  position: { x: number; y: number }
  targetId?: string
}

export interface TerminalLine {
  id: string
  type: 'input' | 'output' | 'error' | 'system'
  content: string
  timestamp: number
}

export interface Capability {
  id: string
  title: string
  description: string
  efficiency: number
  icon: string
}

// ─────────────────────────────────────────────
// /lib/constants.ts  →  SET UP TOGETHER IN HOUR 1
// ─────────────────────────────────────────────

export const COLORS = {
  black:       '#020408',
  navy:        '#050D1A',
  blue:        '#0A1628',
  arcCyan:     '#00D4FF',
  arcBlue:     '#0080FF',
  neonAmber:   '#FFB800',
  neonGreen:   '#00FF88',
  dangerRed:   '#FF3A3A',
  textPrimary: '#E8F4FD',
  textMuted:   '#4A7FA5',
  glassBg:     'rgba(0, 212, 255, 0.03)',
  glassBorder: 'rgba(0, 212, 255, 0.15)',
} as const

export const SECTIONS: SectionId[] = [
  'hero',
  'systems',
  'capabilities',
  'analytics',
  'interface',
  'contact',
]

export const BREAKPOINTS = {
  mobile:  640,
  tablet:  1024,
  desktop: 1280,
  wide:    1440,
} as const

export const ANIMATION = {
  ease:         'cubic-bezier(0.23, 1, 0.32, 1)',
  fastDuration: 200,
  midDuration:  400,
  slowDuration: 800,
  staggerDelay: 100,
} as const

export const JARVIS_VERSION = 'BUILD 7429-A'
export const STARK_SYSTEM_VERSION = 'v4.2.1'
export const DEFAULT_USER = 'DIRECTOR STARK'