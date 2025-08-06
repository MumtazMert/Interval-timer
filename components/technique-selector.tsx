"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TECHNIQUES } from "@/lib/techniques"
import { useTimerStore } from "@/store/timer-store"

const TITLE = "Learning Technique"
const DESCRIPTION = "Select a technique to start learning"

export function TechniqueSelector() {
  const { currentTechnique, setTechnique } = useTimerStore()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{TITLE}</CardTitle>
      </CardHeader>
      <CardContent>
        <Select onValueChange={setTechnique} value={currentTechnique?.id || ""}>
          <SelectTrigger>
            <SelectValue placeholder={DESCRIPTION} />
          </SelectTrigger>
          <SelectContent>
            {TECHNIQUES.map((technique) => (
              <SelectItem key={technique.id} value={technique.id}>
                <div>
                  <div className="font-medium">{technique.name}</div>
                  <div className="text-sm text-muted-foreground">{technique.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  )
}
