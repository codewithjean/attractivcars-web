"use client"

import { Button } from "@/components/ui/button"
import { Car, Plane, Percent, Car as SedanIcon, Truck as SuvIcon, Truck as LargeSuvIcon } from "lucide-react"
import { useState, useEffect } from "react"

const filterOptions = [
  { id: "all", label: "Tous", icon: Car, active: true },
  { id: "berline", label: "Berline", icon: SedanIcon, active: false },
  { id: "petite-suv", label: "Petite SUV", icon: SuvIcon, active: false },
  { id: "grande-suv", label: "Grande SUV", icon: LargeSuvIcon, active: false },
  { id: "promotion", label: "Promotion", icon: Percent, active: false },
  { id: "airports", label: "Aéroports", icon: Plane, active: false },
]

export function FilterNavigation() {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Find the hero section element
      const heroSection = document.querySelector('[data-hero-section]')
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom
        const shouldBeSticky = heroBottom < 0
        setIsSticky(shouldBeSticky)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <div className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-center py-4 sm:py-5">
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
              {filterOptions.map((option) => {
                const Icon = option.icon
                return (
                  <Button
                    key={option.id}
                    variant={option.active ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg whitespace-nowrap transition-all duration-200 ${
                      option.active
                        ? "bg-black text-white hover:bg-gray-800 shadow-md"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm sm:text-base font-medium">{option.label}</span>
                  </Button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      
      {/* Sticky Filter Navigation */}
      {isSticky && (
        <div className="fixed top-[134px] sm:top-[164px] z-30 left-0 right-0 bg-white shadow-md animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center justify-center py-3 sm:py-3.5">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
                {filterOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <Button
                      key={option.id}
                      variant={option.active ? "default" : "ghost"}
                      size="sm"
                      className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg whitespace-nowrap transition-all duration-200 ${
                        option.active
                          ? "bg-black text-white hover:bg-gray-800 shadow-md"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="text-sm sm:text-base font-medium">{option.label}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
