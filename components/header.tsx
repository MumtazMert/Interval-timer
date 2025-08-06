"use client"

import { ThemeToggle } from "./theme-toggle"

const TITLE = "Learning Timer"
const DESCRIPTION = "Master your learning with proven techniques"

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{TITLE}</h1>
          <p className="text-sm text-muted-foreground">{DESCRIPTION}</p>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
