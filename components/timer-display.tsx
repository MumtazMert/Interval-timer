"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw } from "lucide-react"
import { useTimerStore } from "@/store/timer-store"


const DESCRIPTION = "Select a technique to start"

export function TimerDisplay() {
  const { currentTechnique, isRunning, timeLeft, currentPhase, cycleCount, startTimer, pauseTimer, resetTimer, tick } =
    useTimerStore()

  useEffect(() => {
    const interval = setInterval(() => {
      if (isRunning) tick()
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning, tick])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getPhaseLabel = () => {
    switch (currentPhase) {
      case "work":
        return "Work Time"
      case "break":
        return "Break Time"
      case "longBreak":
        return "Long Break"
      default:
        return "Timer"
    }
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case "work":
        return "text-green-600 dark:text-green-400"
      case "break":
        return "text-blue-600 dark:text-blue-400"
      case "longBreak":
        return "text-purple-600 dark:text-purple-400"
      default:
        return ""
    }
  }

  if (!currentTechnique) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-48">
          <p className="text-muted-foreground">{DESCRIPTION}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className={`text-center ${getPhaseColor()}`}>
          {currentTechnique.name} - {getPhaseLabel()}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-6">
        <div className="text-6xl font-mono font-bold">{formatTime(timeLeft)}</div>
        <div className="text-sm text-muted-foreground">Cycle {cycleCount + 1}</div>
        <div className="flex justify-center gap-4">
          <Button onClick={isRunning ? pauseTimer : startTimer} size="lg" className="w-24">
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button onClick={resetTimer} variant="outline" size="lg">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
