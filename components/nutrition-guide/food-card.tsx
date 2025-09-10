"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FoodCardProps {
  food: {
    name: string
    emoji: string
    color: string
  }
  isSelected: boolean
  onSelect: () => void
}

export function FoodCard({ food, isSelected, onSelect }: FoodCardProps) {
  return (
    <Button
      variant="outline"
      onClick={onSelect}
      className={cn(
        "h-20 flex-col space-y-1 border-2 transition-all",
        food.color,
        isSelected ? "bg-gray-800 text-white border-gray-800" : "hover:scale-105",
      )}
    >
      <span className="text-2xl">{food.emoji}</span>
      <span className="text-xs font-medium">{food.name}</span>
    </Button>
  )
}
