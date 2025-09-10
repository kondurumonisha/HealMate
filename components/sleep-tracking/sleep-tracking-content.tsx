"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Clock, Moon, Sun, Bed } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"
import { useState } from "react"

export function SleepTrackingContent() {
  const [sleepHours, setSleepHours] = useState(0)
  const [bedTime, setBedTime] = useState("")
  const [wakeTime, setWakeTime] = useState("")

  const addSleepHours = (hours: number) => {
    setSleepHours(Math.min(sleepHours + hours, 12))
  }

  const resetSleep = () => {
    setSleepHours(0)
    setBedTime("")
    setWakeTime("")
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-6">
        <div className="flex items-center space-x-3 mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Sleep Tracking</h1>
            <p className="text-indigo-100">Track your sleep for better rest!</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Sleep Progress */}
        <Card className="border-2 border-indigo-100">
          <CardContent className="p-6 text-center">
            <Clock className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{sleepHours}hrs / 8hrs</h2>
            <p className="text-gray-600 mb-4">{Math.round((sleepHours / 8) * 100)}% of sleep goal</p>
            <Progress value={(sleepHours / 8) * 100} className="h-3" />
          </CardContent>
        </Card>

        {/* Sleep Input */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Button onClick={() => addSleepHours(1)} className="h-12 bg-indigo-500 hover:bg-indigo-600 text-white">
              <Moon className="w-5 h-5 mr-2" />
              Add 1 Hour
            </Button>
            <Button onClick={() => addSleepHours(0.5)} className="h-12 bg-indigo-500 hover:bg-indigo-600 text-white">
              <Bed className="w-5 h-5 mr-2" />
              Add 30 Min
            </Button>
          </div>

          <Button
            onClick={resetSleep}
            variant="outline"
            className="w-full h-12 border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
          >
            Reset Sleep Data
          </Button>
        </div>

        {/* Sleep Tips */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Sleep Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-indigo-100">
              <Moon className="w-5 h-5 text-indigo-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Consistent bedtime</h4>
                <p className="text-gray-600 text-sm">Go to bed and wake up at the same time every day.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-indigo-100">
              <Sun className="w-5 h-5 text-indigo-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Avoid screens before bed</h4>
                <p className="text-gray-600 text-sm">Stop using devices 1 hour before sleeping.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-indigo-100">
              <Bed className="w-5 h-5 text-indigo-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Create a sleep environment</h4>
                <p className="text-gray-600 text-sm">Keep your bedroom cool, dark, and quiet.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="dashboard" />
    </div>
  )
}
