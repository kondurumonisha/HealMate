"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ExerciseCardProps {
  title: string
  description: string
  onStart: () => void
}

export function ExerciseCard({ title, description, onStart }: ExerciseCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900 mb-1">{title}</h4>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
          <Button onClick={onStart} className="ml-4 bg-green-600 hover:bg-green-700 text-white px-6">
            Start
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
