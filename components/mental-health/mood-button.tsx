"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MoodButtonProps {
  mood: {
    name: string
    emoji: string
    color: string
  }
  isSelected: boolean
  onSelect: () => void
}

export function MoodButton({ mood, isSelected, onSelect }: MoodButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={onSelect}
      className={cn(
        "h-20 flex-col space-y-1 border-2 transition-all",
        mood.color,
        isSelected ? "ring-2 ring-green-500 ring-offset-2" : "hover:scale-105",
      )}
    >
      <span className="text-2xl">{mood.emoji}</span>
      <span className="text-xs font-medium text-gray-700">{mood.name}</span>
    </Button>
  )
}
