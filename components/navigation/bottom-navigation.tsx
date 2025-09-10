"use client"

import { Button } from "@/components/ui/button"
import { Home, Droplets, Heart, Brain, BookOpen } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface BottomNavigationProps {
  currentPage: string
}

const navItems = [
  { id: "dashboard", label: "Home", icon: Home, href: "/dashboard" },
  { id: "water-tracking", label: "Water", icon: Droplets, href: "/water-tracking" },
  { id: "symptom-checker", label: "Health", icon: Heart, href: "/symptom-checker" },
  { id: "mental-health", label: "Mental", icon: Brain, href: "/mental-health" },
  { id: "nutrition-guide", label: "Nutrition", icon: BookOpen, href: "/nutrition-guide" },
]

export function BottomNavigation({ currentPage }: BottomNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id

          return (
            <Link key={item.id} href={item.href}>
              <Button
                variant="ghost"
                size="sm"
                className={cn("flex-col h-12 px-2 py-1 space-y-1", isActive ? "text-purple-600" : "text-gray-600")}
              >
                <Icon className={cn("w-5 h-5", isActive && "text-purple-600")} />
                <span className="text-xs font-medium">{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
