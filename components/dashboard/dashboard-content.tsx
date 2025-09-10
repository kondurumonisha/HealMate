"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Droplets, Heart, Menu, Clock, Apple, Activity, Brain, BookOpen, Stethoscope } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"
import { useState } from "react"

export function DashboardContent() {
  const [waterIntake, setWaterIntake] = useState(0)
  const [sleepHours, setSleepHours] = useState(0)
  const [nutritionScore, setNutritionScore] = useState(0)
  const [activityMinutes, setActivityMinutes] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon">
            <Menu className="w-6 h-6" />
          </Button>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2">
              <Stethoscope className="w-6 h-6 text-purple-600" />
              <h1 className="text-xl font-bold text-purple-600">HealMate</h1>
            </div>
            <p className="text-xs text-gray-500">Your daily partner for a healthier tomorrow</p>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Welcome Banner */}
        <Card className="bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">Hello there! 👋</h2>
            <p className="text-purple-100">Ready to take care of your health today?</p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/water-tracking">
            <Card className="bg-blue-500 text-white border-0 h-24 transition-transform hover:scale-105">
              <CardContent className="p-4 flex items-center justify-center h-full">
                <div className="text-center">
                  <Droplets className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-medium">Track Water</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/symptom-checker">
            <Card className="bg-green-500 text-white border-0 h-24 transition-transform hover:scale-105">
              <CardContent className="p-4 flex items-center justify-center h-full">
                <div className="text-center">
                  <Heart className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-medium">Symptom Check</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/mental-health">
            <Card className="bg-purple-500 text-white border-0 h-24 transition-transform hover:scale-105">
              <CardContent className="p-4 flex items-center justify-center h-full">
                <div className="text-center">
                  <Brain className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-medium">Mental Health</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/nutrition-guide">
            <Card className="bg-orange-500 text-white border-0 h-24 transition-transform hover:scale-105">
              <CardContent className="p-4 flex items-center justify-center h-full">
                <div className="text-center">
                  <BookOpen className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-medium">Nutrition Guide</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Health Stats */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Health Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/water-tracking">
              <Card className="transition-shadow hover:shadow-md cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Water Intake</span>
                    <Droplets className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-2">{waterIntake}ml / 2000ml</p>
                  <Progress value={(waterIntake / 2000) * 100} className="h-2" />
                </CardContent>
              </Card>
            </Link>

            <Card
              className="transition-shadow hover:shadow-md cursor-pointer"
              onClick={() => {
                const hours = prompt("How many hours did you sleep last night?")
                if (hours && !isNaN(Number(hours))) {
                  setSleepHours(Number(hours))
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Sleep Quality</span>
                  <Clock className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">{sleepHours}hrs / 8hrs</p>
                <Progress value={(sleepHours / 8) * 100} className="h-2" />
              </CardContent>
            </Card>

            <Card
              className="transition-shadow hover:shadow-md cursor-pointer"
              onClick={() => {
                const score = prompt("Rate your nutrition today (0-100):")
                if (score && !isNaN(Number(score)) && Number(score) >= 0 && Number(score) <= 100) {
                  setNutritionScore(Number(score))
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Nutrition</span>
                  <Apple className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">{nutritionScore}% / 100%</p>
                <Progress value={nutritionScore} className="h-2" />
              </CardContent>
            </Card>

            <Card
              className="transition-shadow hover:shadow-md cursor-pointer"
              onClick={() => {
                const minutes = prompt("How many minutes of activity did you do today?")
                if (minutes && !isNaN(Number(minutes))) {
                  setActivityMinutes(Number(minutes))
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Activity</span>
                  <Activity className="w-4 h-4 text-orange-500" />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">{activityMinutes}min / 60min</p>
                <Progress value={(activityMinutes / 60) * 100} className="h-2" />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Tips */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-white rounded-lg transition-shadow hover:shadow-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <p className="text-gray-700">Drink water consistently throughout the day</p>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-white rounded-lg transition-shadow hover:shadow-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <p className="text-gray-700">Aim for 7-9 hours of quality sleep</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="dashboard" />
    </div>
  )
}
