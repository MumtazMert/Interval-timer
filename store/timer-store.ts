import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { TimerState, Session } from "@/types"
import { TECHNIQUES } from "@/lib/techniques"

interface TimerActions {
  setTechnique: (techniqueId: string) => void
  startTimer: () => void
  pauseTimer: () => void
  resetTimer: () => void
  tick: () => void
  completeSession: () => void
  setSelectedDate: (date: Date) => void
}

export const useTimerStore = create<TimerState & TimerActions>()(
  persist(
    (set, get) => ({
      currentTechnique: null,
      isRunning: false,
      timeLeft: 0,
      currentPhase: "work",
      cycleCount: 0,
      sessions: [],
      selectedDate: new Date(),

      setTechnique: (techniqueId) => {
        const technique = TECHNIQUES.find((t) => t.id === techniqueId)
        if (technique) {
          set({
            currentTechnique: technique,
            timeLeft: technique.workDuration,
            currentPhase: "work",
            cycleCount: 0,
            isRunning: false,
          })
        }
      },

      startTimer: () => set({ isRunning: true }),
      pauseTimer: () => set({ isRunning: false }),
      resetTimer: () => {
        const { currentTechnique } = get()
        if (currentTechnique) {
          set({
            timeLeft: currentTechnique.workDuration,
            currentPhase: "work",
            cycleCount: 0,
            isRunning: false,
          })
        }
      },

      tick: () => {
        const state = get()
        if (!state.isRunning || state.timeLeft <= 0) return

        const newTimeLeft = state.timeLeft - 1
        if (newTimeLeft <= 0) {
          get().completeSession()
        } else {
          set({ timeLeft: newTimeLeft })
        }
      },

      completeSession: () => {
        const state = get()
        const { currentTechnique, currentPhase, cycleCount } = state

        if (!currentTechnique) return

        const newSession: Session = {
          id: Date.now().toString(),
          technique: currentTechnique.name,
          date: new Date().toISOString().split("T")[0],
          duration: currentTechnique.workDuration,
          completed: true,
        }

        let nextPhase: "work" | "break" | "longBreak" = "work"
        let nextTimeLeft = currentTechnique.workDuration
        let nextCycleCount = cycleCount

        if (currentPhase === "work") {
          nextCycleCount += 1
          if (currentTechnique.cyclesBeforeLongBreak && nextCycleCount % currentTechnique.cyclesBeforeLongBreak === 0) {
            nextPhase = "longBreak"
            nextTimeLeft = currentTechnique.longBreakDuration || currentTechnique.breakDuration
          } else {
            nextPhase = "break"
            nextTimeLeft = currentTechnique.breakDuration
          }
        }

        set({
          sessions: [...state.sessions, newSession],
          currentPhase: nextPhase,
          timeLeft: nextTimeLeft,
          cycleCount: nextCycleCount,
          isRunning: false,
        })
      },

      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    { name: "timer-store" },
  ),
)
