"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Stethoscope, Thermometer } from "lucide-react"
import Link from "next/link"
import { SymptomButton } from "./symptom-button"
import { BottomNavigation } from "@/components/navigation/bottom-navigation"

const symptomCategories = {
  General: ["Fatigue", "Headache", "Fever", "Nausea"],
  Respiratory: ["Cough", "Shortness of breath", "Sore throat", "Runny nose"],
  Digestive: ["Stomach pain", "Diarrhea", "Constipation", "Bloating"],
}

const symptomTips: Record<string, string[]> = {
  Fatigue: [
    "Get 7-9 hours of quality sleep each night",
    "Stay hydrated by drinking plenty of water",
    "Take short breaks during work to rest",
    "Consider iron-rich foods if you have low energy",
  ],
  Headache: [
    "Stay hydrated - dehydration is a common cause",
    "Apply a cold or warm compress to your head",
    "Practice relaxation techniques to reduce stress",
    "Avoid bright lights and loud noises",
  ],
  Fever: [
    "Rest and get plenty of sleep",
    "Drink fluids to prevent dehydration",
    "Take fever-reducing medication if needed",
    "Seek medical attention if fever exceeds 103°F (39.4°C)",
  ],
  Nausea: [
    "Eat small, frequent meals instead of large ones",
    "Try ginger tea or ginger supplements",
    "Avoid strong odors and greasy foods",
    "Stay hydrated with clear fluids",
  ],
  Cough: [
    "Stay hydrated to thin mucus",
    "Use a humidifier to moisten the air",
    "Try honey to soothe throat irritation",
    "Avoid smoking and secondhand smoke",
  ],
  "Shortness of breath": [
    "Sit upright and lean slightly forward",
    "Practice pursed-lip breathing",
    "Use a fan to circulate air",
    "Seek immediate medical attention if severe",
  ],
  "Sore throat": [
    "Gargle with warm salt water",
    "Drink warm liquids like tea with honey",
    "Use throat lozenges or sprays",
    "Avoid irritants like smoke",
  ],
  "Runny nose": [
    "Use saline nasal rinses",
    "Stay hydrated to thin mucus",
    "Use a humidifier in your room",
    "Avoid known allergens",
  ],
  "Stomach pain": [
    "Eat bland foods like rice, bananas, and toast",
    "Apply heat to your abdomen",
    "Stay hydrated with clear fluids",
    "Avoid spicy, fatty, or acidic foods",
  ],
  Diarrhea: [
    "Stay hydrated with electrolyte solutions",
    "Eat the BRAT diet (bananas, rice, applesauce, toast)",
    "Avoid dairy, caffeine, and high-fiber foods",
    "Rest and let your body recover",
  ],
  Constipation: [
    "Increase fiber intake with fruits and vegetables",
    "Drink plenty of water throughout the day",
    "Exercise regularly to promote digestion",
    "Consider probiotic foods like yogurt",
  ],
  Bloating: [
    "Eat smaller, more frequent meals",
    "Avoid carbonated drinks and chewing gum",
    "Try peppermint tea to aid digestion",
    "Identify and avoid trigger foods",
  ],
}

export function SymptomCheckerContent() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [showTips, setShowTips] = useState(false)
  const [currentTips, setCurrentTips] = useState<string[]>([])

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) => (prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]))
  }

  const handleCheckSymptoms = () => {
    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom to check.")
      return
    }

    const allTips: string[] = []
    selectedSymptoms.forEach((symptom) => {
      if (symptomTips[symptom]) {
        allTips.push(...symptomTips[symptom])
      }
    })

    setCurrentTips(allTips)
    setShowTips(true)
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
          <h1 className="text-xl font-bold text-gray-900 ml-4">Symptom Checker</h1>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Title Banner */}
        <Card className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">Symptom Checker</h2>
            <p className="text-red-100">Check your symptoms and get recommendations</p>
          </CardContent>
        </Card>

        {/* Symptom Categories */}
        {Object.entries(symptomCategories).map(([category, symptoms]) => (
          <div key={category}>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{category}</h3>
            <div className="grid grid-cols-2 gap-3">
              {symptoms.map((symptom) => (
                <SymptomButton
                  key={symptom}
                  symptom={symptom}
                  isSelected={selectedSymptoms.includes(symptom)}
                  onToggle={() => toggleSymptom(symptom)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Check Symptoms Button */}
        <Button
          onClick={handleCheckSymptoms}
          className="w-full h-14 text-lg font-medium bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white border-0"
        >
          <Stethoscope className="w-6 h-6 mr-2" />
          Check Symptoms
        </Button>

        {showTips && currentTips.length > 0 && (
          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-green-800 mb-4">Recommended Tips for Your Symptoms</h3>
              <div className="space-y-3">
                {currentTips.slice(0, 6).map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <p className="text-green-700">{tip}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
                <p className="text-yellow-800 text-sm font-medium">
                  ⚠️ These are general recommendations. Please consult a healthcare professional for persistent or severe
                  symptoms.
                </p>
              </div>
              <Button onClick={() => setShowTips(false)} variant="outline" className="mt-4 w-full">
                Close Tips
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Health Tips */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Health Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg">
              <Thermometer className="w-5 h-5 text-purple-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Monitor your temperature</h4>
                <p className="text-gray-600 text-sm">Take your temperature if you feel unwell to detect fever.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-white rounded-lg">
              <Stethoscope className="w-5 h-5 text-purple-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Keep a symptom diary</h4>
                <p className="text-gray-600 text-sm">Track your symptoms daily to identify patterns and triggers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentPage="symptom-checker" />
    </div>
  )
}
