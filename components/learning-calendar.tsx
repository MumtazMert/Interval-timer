"use client"

import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTimerStore } from "@/store/timer-store"

const TITLE = "Learning Calendar"
const DESCRIPTION = "Days with learning sessions"

export function LearningCalendar() {
  const { sessions, selectedDate, setSelectedDate } = useTimerStore()

  const getSessionDates = () => {
    return sessions.reduce(
      (acc, session) => {
        const date = session.date
        acc[date] = (acc[date] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
  }

  const sessionDates = getSessionDates()

  const modifiers = {
    hasSession: (date: Date) => {
      const dateStr = date.toISOString().split("T")[0]
      return sessionDates[dateStr] > 0
    },
  }

  const modifiersStyles = {
    hasSession: {
      backgroundColor: "hsl(var(--primary))",
      color: "hsl(var(--primary-foreground))",
      borderRadius: "50%",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{TITLE}</CardTitle>
      </CardHeader>
      <CardContent>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => date && setSelectedDate(date)}
          modifiers={modifiers}
          modifiersStyles={modifiersStyles}
          className="rounded-md border w-full"
        />
        <div className="mt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span>{DESCRIPTION}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
