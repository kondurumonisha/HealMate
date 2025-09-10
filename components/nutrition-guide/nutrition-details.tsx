"use client"

import { Card, CardContent } from "@/components/ui/card"

interface NutritionDetailsProps {
  nutrition: {
    name: string
    emoji: string
    calories: number
    protein: string
    carbs: string
    fat: string
  }
}

export function NutritionDetails({ nutrition }: NutritionDetailsProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center mb-6">
          <span className="text-3xl mr-3">{nutrition.emoji}</span>
          <h3 className="text-2xl font-bold text-gray-900">{nutrition.name} Nutrition</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Calories</p>
            <p className="text-3xl font-bold text-gray-900">{nutrition.calories}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Protein</p>
            <p className="text-3xl font-bold text-gray-900">{nutrition.protein}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Carbs</p>
            <p className="text-3xl font-bold text-gray-900">{nutrition.carbs}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Fat</p>
            <p className="text-3xl font-bold text-gray-900">{nutrition.fat}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
