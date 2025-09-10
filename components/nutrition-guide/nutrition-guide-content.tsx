"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"
import { FoodCard } from "./food-card"
import { NutritionDetails } from "./nutrition-details"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"

const foods = [
  // Fruits
  { name: "Apple", emoji: "🍎", color: "bg-red-50", category: "fruit" },
  { name: "Banana", emoji: "🍌", color: "bg-yellow-50", category: "fruit" },
  { name: "Orange", emoji: "🍊", color: "bg-orange-50", category: "fruit" },
  { name: "Grapes", emoji: "🍇", color: "bg-purple-50", category: "fruit" },
  { name: "Strawberry", emoji: "🍓", color: "bg-red-50", category: "fruit" },
  { name: "Watermelon", emoji: "🍉", color: "bg-green-50", category: "fruit" },
  { name: "Pineapple", emoji: "🍍", color: "bg-yellow-50", category: "fruit" },
  { name: "Kiwi", emoji: "🥝", color: "bg-green-50", category: "fruit" },
  // Vegetables
  { name: "Carrot", emoji: "🥕", color: "bg-orange-50", category: "vegetable" },
  { name: "Broccoli", emoji: "🥦", color: "bg-green-50", category: "vegetable" },
  { name: "Tomato", emoji: "🍅", color: "bg-red-50", category: "vegetable" },
  { name: "Bell Pepper", emoji: "🫑", color: "bg-green-50", category: "vegetable" },
  // Leafy Greens
  { name: "Spinach", emoji: "🥬", color: "bg-green-50", category: "leafy" },
  { name: "Lettuce", emoji: "🥬", color: "bg-green-50", category: "leafy" },
  { name: "Kale", emoji: "🥬", color: "bg-green-50", category: "leafy" },
  { name: "Cabbage", emoji: "🥬", color: "bg-green-50", category: "leafy" },
]

const nutritionDatabase: Record<string, any> = {
  Apple: {
    name: "Apple",
    emoji: "🍎",
    calories: 52,
    protein: "0.3g",
    carbs: "14g",
    fat: "0.2g",
    fiber: "2.4g",
    vitaminC: "4.6mg",
  },
  Banana: {
    name: "Banana",
    emoji: "🍌",
    calories: 89,
    protein: "1.1g",
    carbs: "23g",
    fat: "0.3g",
    fiber: "2.6g",
    potassium: "358mg",
  },
  Orange: {
    name: "Orange",
    emoji: "🍊",
    calories: 62,
    protein: "1.2g",
    carbs: "15g",
    fat: "0.2g",
    fiber: "3.1g",
    vitaminC: "70mg",
  },
  Grapes: {
    name: "Grapes",
    emoji: "🍇",
    calories: 62,
    protein: "0.6g",
    carbs: "16g",
    fat: "0.2g",
    fiber: "0.9g",
    antioxidants: "High",
  },
  Strawberry: {
    name: "Strawberry",
    emoji: "🍓",
    calories: 32,
    protein: "0.7g",
    carbs: "8g",
    fat: "0.3g",
    fiber: "2g",
    vitaminC: "89mg",
  },
  Watermelon: {
    name: "Watermelon",
    emoji: "🍉",
    calories: 30,
    protein: "0.6g",
    carbs: "8g",
    fat: "0.2g",
    fiber: "0.4g",
    water: "91%",
  },
  Pineapple: {
    name: "Pineapple",
    emoji: "🍍",
    calories: 50,
    protein: "0.5g",
    carbs: "13g",
    fat: "0.1g",
    fiber: "1.4g",
    vitaminC: "48mg",
  },
  Kiwi: {
    name: "Kiwi",
    emoji: "🥝",
    calories: 61,
    protein: "1.1g",
    carbs: "15g",
    fat: "0.5g",
    fiber: "3g",
    vitaminC: "93mg",
  },
  Carrot: {
    name: "Carrot",
    emoji: "🥕",
    calories: 41,
    protein: "0.9g",
    carbs: "10g",
    fat: "0.2g",
    fiber: "2.8g",
    betaCarotene: "8285μg",
  },
  Broccoli: {
    name: "Broccoli",
    emoji: "🥦",
    calories: 34,
    protein: "2.8g",
    carbs: "7g",
    fat: "0.4g",
    fiber: "2.6g",
    vitaminK: "102μg",
  },
  Tomato: {
    name: "Tomato",
    emoji: "🍅",
    calories: 18,
    protein: "0.9g",
    carbs: "4g",
    fat: "0.2g",
    fiber: "1.2g",
    lycopene: "2573μg",
  },
  "Bell Pepper": {
    name: "Bell Pepper",
    emoji: "🫑",
    calories: 31,
    protein: "1g",
    carbs: "7g",
    fat: "0.3g",
    fiber: "2.5g",
    vitaminC: "190mg",
  },
  Spinach: {
    name: "Spinach",
    emoji: "🥬",
    calories: 23,
    protein: "2.9g",
    carbs: "4g",
    fat: "0.4g",
    fiber: "2.2g",
    iron: "2.7mg",
  },
  Lettuce: {
    name: "Lettuce",
    emoji: "🥬",
    calories: 15,
    protein: "1.4g",
    carbs: "3g",
    fat: "0.2g",
    fiber: "1.3g",
    folate: "38μg",
  },
  Kale: {
    name: "Kale",
    emoji: "🥬",
    calories: 49,
    protein: "4.3g",
    carbs: "9g",
    fat: "0.9g",
    fiber: "3.6g",
    vitaminK: "704μg",
  },
  Cabbage: {
    name: "Cabbage",
    emoji: "🥬",
    calories: 25,
    protein: "1.3g",
    carbs: "6g",
    fat: "0.1g",
    fiber: "2.5g",
    vitaminC: "37mg",
  },
}

export function NutritionGuideContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFood, setSelectedFood] = useState("Orange")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || food.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-gray-900 ml-4">Nutrition Guide</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Title Banner */}
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">Nutrition Guide</h2>
            <p className="text-green-100">Discover healthy foods and their benefits</p>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search foods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className="whitespace-nowrap"
          >
            All Foods
          </Button>
          <Button
            variant={selectedCategory === "fruit" ? "default" : "outline"}
            onClick={() => setSelectedCategory("fruit")}
            className="whitespace-nowrap"
          >
            🍎 Fruits
          </Button>
          <Button
            variant={selectedCategory === "vegetable" ? "default" : "outline"}
            onClick={() => setSelectedCategory("vegetable")}
            className="whitespace-nowrap"
          >
            🥕 Vegetables
          </Button>
          <Button
            variant={selectedCategory === "leafy" ? "default" : "outline"}
            onClick={() => setSelectedCategory("leafy")}
            className="whitespace-nowrap"
          >
            🥬 Leafy Greens
          </Button>
        </div>

        {/* Popular Foods */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {selectedCategory === "all"
              ? "All Foods"
              : selectedCategory === "fruit"
                ? "Fruits"
                : selectedCategory === "vegetable"
                  ? "Vegetables"
                  : "Leafy Greens"}
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.name}
                food={food}
                isSelected={selectedFood === food.name}
                onSelect={() => setSelectedFood(food.name)}
              />
            ))}
          </div>
        </div>

        {selectedFood && nutritionDatabase[selectedFood] && (
          <NutritionDetails nutrition={nutritionDatabase[selectedFood]} />
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="nutrition-guide" />
    </div>
  )
}
