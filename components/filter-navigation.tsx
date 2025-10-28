"use client"

import { Button } from "@/components/ui/button"
import { Car, Plane, Calendar, MapPin, Truck, Building2 } from "lucide-react"

const filterOptions = [
  { id: "all", label: "All", icon: Car, active: true },
  { id: "airports", label: "Airports", icon: Plane, active: false },
  { id: "monthly", label: "Monthly", icon: Calendar, active: false },
  { id: "nearby", label: "Nearby", icon: MapPin, active: false },
  { id: "delivered", label: "Delivered", icon: Truck, active: false },
  { id: "cities", label: "Cities", icon: Building2, active: false },
]

export function FilterNavigation() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-center py-3 sm:py-4">
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {filterOptions.map((option) => {
              const Icon = option.icon
              return (
                <Button
                  key={option.id}
                  variant={option.active ? "default" : "ghost"}
                  size="sm"
                  className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-lg whitespace-nowrap ${
                    option.active
                      ? "bg-black text-white hover:bg-gray-800"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm font-medium">{option.label}</span>
                </Button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
