"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Droplets, Plus, RotateCcw, Clock, Apple } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"

export function WaterTrackingContent() {
  const [waterIntake, setWaterIntake] = useState(0)
  const dailyGoal = 2000
  const percentage = Math.min((waterIntake / dailyGoal) * 100, 100)

  const addWater = () => {
    setWaterIntake((prev) => Math.min(prev + 250, dailyGoal))
  }

  const resetIntake = () => {
    setWaterIntake(0)
  }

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
          <h1 className="text-xl font-bold text-gray-900 ml-4">Water Tracking</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Title Banner */}
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">Water Tracking</h2>
            <p className="text-blue-100">Stay hydrated for better health!</p>
          </CardContent>
        </Card>

        {/* Water Progress */}
        <Card>
          <CardContent className="p-6 text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {waterIntake}ml / {dailyGoal}ml
            </h3>
            <Progress value={percentage} className="h-4 mb-4" />
            <p className="text-gray-600">{Math.round(percentage)}% of daily goal</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={addWater}
            className="w-full h-14 text-lg font-medium bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Plus className="w-6 h-6 mr-2" />
            Add 250ml
          </Button>

          <Button
            onClick={resetIntake}
            variant="outline"
            className="w-full h-12 text-base font-medium border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset Daily Intake
          </Button>
        </div>

        {/* Hydration Tips */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Hydration Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg">
              <Droplets className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Start your day with water</h4>
                <p className="text-gray-600 text-sm">
                  Drink a glass of water first thing in the morning to kickstart hydration.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg">
              <Clock className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Set reminders</h4>
                <p className="text-gray-600 text-sm">Set hourly reminders to drink water throughout the day.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg">
              <Apple className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Eat water-rich foods</h4>
                <p className="text-gray-600 text-sm">Include fruits like watermelon and cucumbers in your diet.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="water-tracking" />
    </div>
  )
}
