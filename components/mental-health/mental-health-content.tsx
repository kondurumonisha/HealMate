"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart } from "lucide-react"
import Link from "next/link"
import { MoodButton } from "./mood-button"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"

const moods = [
  { name: "Happy", emoji: "😊", color: "bg-yellow-100 border-yellow-300" },
  { name: "Sad", emoji: "😢", color: "bg-blue-100 border-blue-300" },
  { name: "Anxious", emoji: "😰", color: "bg-purple-100 border-purple-300" },
  { name: "Stressed", emoji: "😵", color: "bg-red-100 border-red-300" },
  { name: "Angry", emoji: "😡", color: "bg-red-100 border-red-300" },
  { name: "Tired", emoji: "😴", color: "bg-indigo-100 border-indigo-300" },
  { name: "Neutral", emoji: "😐", color: "bg-slate-100 border-slate-300" },
  { name: "Grateful", emoji: "😌", color: "bg-green-100 border-green-300" },
]

const moodTips: Record<string, string[]> = {
  Happy: [
    "Share your positive energy with others",
    "Practice gratitude for this good feeling",
    "Engage in activities that maintain your mood",
    "Consider helping someone else today",
  ],
  Sad: [
    "Allow yourself to feel these emotions",
    "Reach out to a trusted friend or family member",
    "Try gentle physical activity like walking",
    "Consider journaling about your feelings",
  ],
  Anxious: [
    "Practice deep breathing exercises",
    "Try the 5-4-3-2-1 grounding technique",
    "Limit caffeine and alcohol intake",
    "Focus on what you can control right now",
  ],
  Stressed: [
    "Take regular breaks throughout your day",
    "Practice progressive muscle relaxation",
    "Prioritize your tasks and delegate when possible",
    "Ensure you're getting adequate sleep",
  ],
  Angry: [
    "Take deep breaths before reacting",
    "Try physical exercise to release tension",
    "Express your feelings in a healthy way",
    "Consider what triggered this emotion",
  ],
  Tired: [
    "Ensure you're getting 7-9 hours of sleep",
    "Take short power naps if needed (20-30 minutes)",
    "Check your iron and vitamin levels",
    "Reduce screen time before bedtime",
  ],
  Neutral: [
    "This is a balanced emotional state",
    "Use this calm time for reflection",
    "Consider setting small, achievable goals",
    "Practice mindfulness to stay present",
  ],
  Grateful: [
    "Write down three things you're thankful for",
    "Express gratitude to someone important to you",
    "Reflect on positive experiences from your day",
    "Consider volunteering or helping others",
  ],
}

const exercises = [
  {
    title: "5-minute breathing meditation",
    description: "Focus on your breath to calm your mind and reduce stress.",
    duration: 5,
  },
  {
    title: "Body scan relaxation",
    description: "Progressive relaxation technique to release physical tension.",
    duration: 10,
  },
  {
    title: "Gratitude reflection",
    description: "Reflect on positive aspects of your life to boost mood.",
    duration: 7,
  },
  {
    title: "Progressive muscle relaxation",
    description: "Systematic tensing and relaxing of muscle groups.",
    duration: 15,
  },
]

export function MentalHealthContent() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [showMoodTips, setShowMoodTips] = useState(false)
  const [currentMoodTips, setCurrentMoodTips] = useState<string[]>([])
  const [activeExercise, setActiveExercise] = useState<string | null>(null)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood)
    if (moodTips[mood]) {
      setCurrentMoodTips(moodTips[mood])
      setShowMoodTips(true)
    }
  }

  const startExercise = (exerciseTitle: string) => {
    setActiveExercise(exerciseTitle)
  }

  const completeExercise = (exerciseTitle: string) => {
    setCompletedExercises((prev) => [...prev, exerciseTitle])
    setActiveExercise(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-green-600 text-white px-4 py-4">
        <div className="flex items-center">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="text-white hover:bg-green-700">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <Heart className="w-6 h-6 ml-4 mr-2" />
          <h1 className="text-xl font-bold">Mental Health</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Mood Selection */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">How are you feeling today?</h2>
            <div className="grid grid-cols-4 gap-3">
              {moods.map((mood) => (
                <MoodButton
                  key={mood.name}
                  mood={mood}
                  isSelected={selectedMood === mood.name}
                  onSelect={() => handleMoodSelect(mood.name)}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Mood-based Tips */}
        {showMoodTips && currentMoodTips.length > 0 && (
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-purple-800 mb-4">Tips for feeling {selectedMood?.toLowerCase()}</h3>
              <div className="space-y-3">
                {currentMoodTips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <p className="text-purple-700">{tip}</p>
                  </div>
                ))}
              </div>
              <Button onClick={() => setShowMoodTips(false)} variant="outline" className="mt-4 w-full">
                Close Tips
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Mindfulness Exercises */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Mindfulness Exercises</h3>
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <Card key={index} className="transition-shadow hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{exercise.title}</h4>
                      <p className="text-gray-600 text-sm mb-2">{exercise.description}</p>
                      <p className="text-xs text-gray-500">Duration: {exercise.duration} minutes</p>
                    </div>
                    <div className="ml-4">
                      {completedExercises.includes(exercise.title) ? (
                        <Button disabled className="bg-green-500 text-white">
                          ✓ Completed
                        </Button>
                      ) : activeExercise === exercise.title ? (
                        <Button
                          onClick={() => completeExercise(exercise.title)}
                          className="bg-orange-500 hover:bg-orange-600 text-white"
                        >
                          Complete
                        </Button>
                      ) : (
                        <Button
                          onClick={() => startExercise(exercise.title)}
                          className="bg-green-500 hover:bg-green-600 text-white"
                        >
                          Start
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="mental-health" />
    </div>
  )
}
