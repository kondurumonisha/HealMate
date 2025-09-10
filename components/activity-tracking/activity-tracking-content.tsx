"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Activity, Zap, Target, Timer } from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"
import { useState } from "react"

export function ActivityTrackingContent() {
  const [activityMinutes, setActivityMinutes] = useState(0)

  const addActivity = (minutes: number) => {
    setActivityMinutes(Math.min(activityMinutes + minutes, 180))
  }

  const resetActivity = () => {
    setActivityMinutes(0)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-6">
        <div className="flex items-center space-x-3 mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Activity Tracking</h1>
            <p className="text-orange-100">Stay active for better health!</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Activity Progress */}
        <Card className="border-2 border-orange-100">
          <CardContent className="p-6 text-center">
            <Activity className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{activityMinutes}min / 60min</h2>
            <p className="text-gray-600 mb-4">{Math.round((activityMinutes / 60) * 100)}% of daily goal</p>
            <Progress value={(activityMinutes / 60) * 100} className="h-3" />
          </CardContent>
        </Card>

        {/* Activity Input */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Button onClick={() => addActivity(15)} className="h-12 bg-orange-500 hover:bg-orange-600 text-white">
              <Timer className="w-5 h-5 mr-2" />
              Add 15 Min
            </Button>
            <Button onClick={() => addActivity(30)} className="h-12 bg-orange-500 hover:bg-orange-600 text-white">
              <Zap className="w-5 h-5 mr-2" />
              Add 30 Min
            </Button>
          </div>

          <Button
            onClick={resetActivity}
            variant="outline"
            className="w-full h-12 border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
          >
            Reset Activity Data
          </Button>
        </div>

        {/* Activity Tips */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Activity Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-orange-100">
              <Target className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Start small</h4>
                <p className="text-gray-600 text-sm">Begin with 10-15 minutes of activity daily.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-orange-100">
              <Zap className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Mix it up</h4>
                <p className="text-gray-600 text-sm">Try different activities to stay motivated.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-orange-100">
              <Timer className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">Track progress</h4>
                <p className="text-gray-600 text-sm">Monitor your daily activity to build habits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="dashboard" />
    </div>
  )
}
