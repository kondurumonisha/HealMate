"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SymptomButtonProps {
  symptom: string
  isSelected: boolean
  onToggle: () => void
}

export function SymptomButton({ symptom, isSelected, onToggle }: SymptomButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={onToggle}
      className={cn(
        "h-16 text-base font-medium border-2 transition-all",
        isSelected
          ? "border-red-500 bg-red-50 text-red-700 hover:bg-red-100"
          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50",
      )}
    >
      {symptom}
    </Button>
  )
}
