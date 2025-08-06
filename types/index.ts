export interface TimerTechnique {
  id: string
  name: string
  description: string
  workDuration: number
  breakDuration: number
  longBreakDuration?: number
  cyclesBeforeLongBreak?: number
}

export interface Session {
  id: string
  technique: string
  date: string
  duration: number
  completed: boolean
}

export interface TimerState {
  currentTechnique: TimerTechnique | null
  isRunning: boolean
  timeLeft: number
  currentPhase: "work" | "break" | "longBreak"
  cycleCount: number
  sessions: Session[]
  selectedDate: Date
}
