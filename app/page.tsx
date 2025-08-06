"use client"

import { Header } from "@/components/header"
import { TechniqueSelector } from "@/components/technique-selector"
import { TimerDisplay } from "@/components/timer-display"
import { LearningCalendar } from "@/components/learning-calendar"
import { LearningStats } from "@/components/learning-stats"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background transition-colors">
      <Header />

      <main className="container mx-auto p-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TechniqueSelector />
            <TimerDisplay />
          </div>

          <div className="space-y-6">
            <LearningCalendar />
            <LearningStats />
          </div>
        </div>
      </main>
    </div>
  )
}
