import type { TimerTechnique } from "@/types"

export const TECHNIQUES: TimerTechnique[] = [
  {
    id: "pomodoro",
    name: "Pomodoro",
    description: "25min work, 5min break",
    workDuration: 25 * 60,
    breakDuration: 5 * 60,
    longBreakDuration: 15 * 60,
    cyclesBeforeLongBreak: 4,
  },
  {
    id: "52-17",
    name: "52/17 Rule",
    description: "52min work, 17min break",
    workDuration: 52 * 60,
    breakDuration: 17 * 60,
  },
  {
    id: "90-minute",
    name: "90-Minute Rule",
    description: "90min focused work",
    workDuration: 90 * 60,
    breakDuration: 20 * 60,
  },
  {
    id: "time-blocking",
    name: "Time Blocking",
    description: "60min focused blocks",
    workDuration: 60 * 60,
    breakDuration: 15 * 60,
  },
  {
    id: "eisenhower",
    name: "Eisenhower Matrix",
    description: "45min priority tasks",
    workDuration: 45 * 60,
    breakDuration: 15 * 60,
  },
  {
    id: "pareto",
    name: "80/20 Rule",
    description: "40min high-impact work",
    workDuration: 40 * 60,
    breakDuration: 10 * 60,
  },
  {
    id: "flowtime",
    name: "Flowtime Technique",
    description: "Work until natural break",
    workDuration: 25 * 60,
    breakDuration: 5 * 60,
  },
  {
    id: "two-minute",
    name: "Two-Minute Rule",
    description: "2min quick tasks",
    workDuration: 2 * 60,
    breakDuration: 1 * 60,
  },
]
