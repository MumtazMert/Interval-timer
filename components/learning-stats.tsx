"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useTimerStore } from "@/store/timer-store"

const TITLE = "Weekly Progress"
const DESCRIPTION = "Sessions completed over the last 7 days"

export function LearningStats() {
  const { sessions } = useTimerStore()

  const getWeeklyData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split("T")[0]
    })

    return last7Days.map((date) => {
      const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "short" })
      const sessionsCount = sessions.filter((s) => s.date === date).length
      const totalMinutes = sessions
        .filter((s) => s.date === date)
        .reduce((acc, s) => acc + Math.round(s.duration / 60), 0)

      return {
        day: dayName,
        sessions: sessionsCount,
        minutes: totalMinutes,
        date: date,
      }
    })
  }

  const weeklyData = getWeeklyData()
  const totalSessions = sessions.length
  const totalMinutes = sessions.reduce((acc, s) => acc + Math.round(s.duration / 60), 0)
  const currentStreak = getCurrentStreak()

  function getCurrentStreak() {
    if (sessions.length === 0) return 0

    const today = new Date().toISOString().split("T")[0]
    const uniqueDates = [...new Set(sessions.map(s => s.date))].sort().reverse()

    let streak = 0
    const currentDate = new Date()

    for (const sessionDate of uniqueDates) {
      const dateStr = currentDate.toISOString().split("T")[0]
      if (sessionDate === dateStr) {
        streak++
        currentDate.setDate(currentDate.getDate() - 1)
      } else {
        break
      }
    }

    return streak
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{`${label}`}</p>
          <p className="text-primary">
            {`Sessions: ${payload[0].value}`}
          </p>
          {payload[0].payload.minutes > 0 && (
            <p className="text-muted-foreground text-sm">
              {`${payload[0].payload.minutes} minutes`}
            </p>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSessions}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Minutes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMinutes}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStreak}</div>
            <p className="text-xs text-muted-foreground">days</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{TITLE}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  className="fill-muted-foreground"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  className="fill-muted-foreground"
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="sessions"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                  className="fill-primary"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            <p>{DESCRIPTION}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
