"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Play, Clock, ChevronDown } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export function HeroSearch() {
  const [isSticky, setIsSticky] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom
        const shouldBeSticky = heroBottom < 0
        setIsSticky(shouldBeSticky)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check initial state

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <div ref={heroRef} className="w-full">
        <div className="bg-primary text-primary-foreground overflow-hidden rounded-lg">
          <section className="relative py-8 sm:py-10 md:py-12 lg:py-16">
            <div className="absolute inset-0 bg-[url('/luxury-car-dashboard.png')] bg-cover bg-center opacity-20" />
            <div className="relative">
              {/* Hero Content - Centered with max-width 1200px */}
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl sm:max-w-3xl mx-auto text-center mb-6 sm:mb-8 lg:mb-10">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-balance">
                    Trouvez votre véhicule parfait
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90">
                    Louez des voitures auprès d'hôtes locaux de confiance, où que vous alliez
                  </p>
                </div>

                {/* Search Bar - Original position */}
                <div>
                  <div className="w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] divide-y sm:divide-y-0 [&>*:nth-child(3)]:border-r-0">
                      {/* Where Section */}
                      <div className="p-3 sm:p-4 lg:p-5 sm:col-span-2 lg:col-span-1">
                        <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                          <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Où</label>
                          <div className="relative">
                            <MapPin className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                            <Input 
                              placeholder="Ville, aéroport, adresse ou hôtel" 
                              className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* From Section */}
                      <div className="p-3 sm:p-4 lg:p-5 relative">
                        <div className="absolute left-0 top-6 bottom-6 sm:top-6 sm:bottom-6 lg:top-8 lg:bottom-8 w-px bg-gray-200 hidden sm:block"></div>
                        <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                          <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Du</label>
                          <div className="flex gap-2 sm:gap-2">
                            <div className="relative flex-1">
                              <Calendar className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="date" 
                                placeholder="Ajouter des dates" 
                                className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                              />
                              <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                            <div className="relative flex-1">
                              <Clock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="time" 
                                placeholder="Ajouter l'heure" 
                                className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                              />
                              <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Until Section */}
                      <div className="p-3 sm:p-4 lg:p-5 relative">
                        <div className="absolute left-0 top-6 bottom-6 sm:top-6 sm:bottom-6 lg:top-8 lg:bottom-8 w-px bg-gray-200 hidden sm:block"></div>
                        <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                          <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Au</label>
                          <div className="flex gap-2 sm:gap-2">
                            <div className="relative flex-1">
                              <Calendar className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="date" 
                                placeholder="Ajouter des dates" 
                                className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                              />
                              <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                            <div className="relative flex-1">
                              <Clock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="time" 
                                placeholder="Ajouter l'heure" 
                                className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                              />
                              <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Search Button */}
                      <div className="p-3 sm:p-4 lg:p-5 flex items-end sm:col-span-2 lg:col-span-1">
                        <Button 
                          size="lg" 
                          className="h-11 sm:h-12 px-6 sm:px-8 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-xl text-sm sm:text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Search className="h-5 w-5 sm:h-5 sm:w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Button outside search form */}
                {!isSticky && (
                  <div className="mt-6 sm:mt-8 text-center">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="bg-black text-white border-black hover:bg-gray-800 rounded-lg px-6 py-3"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Découvrez DriveShare
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
      
      {/* Sticky Search Bar - Fixed when scrolling */}
      {isSticky && (
        <div className="fixed top-20 sm:top-24 z-40 left-0 right-0 px-4 sm:px-6 lg:px-8 pointer-events-none">
          <div className="max-w-[1200px] mx-auto pointer-events-auto">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-top duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] divide-y sm:divide-y-0 [&>*:nth-child(3)]:border-r-0">
                {/* Where Section */}
                <div className="p-3 sm:p-4 lg:p-5 sm:col-span-2 lg:col-span-1">
                  <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                    <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Où</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                      <Input 
                        placeholder="Ville, aéroport, adresse ou hôtel" 
                        className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                      />
                    </div>
                  </div>
                </div>
                
                {/* From Section */}
                <div className="p-3 sm:p-4 lg:p-5 relative">
                  <div className="absolute left-0 top-6 bottom-6 sm:top-6 sm:bottom-6 lg:top-8 lg:bottom-8 w-px bg-gray-200 hidden sm:block"></div>
                  <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                    <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Du</label>
                    <div className="flex gap-2 sm:gap-2">
                      <div className="relative flex-1">
                        <Calendar className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                        <Input 
                          type="date" 
                          placeholder="Ajouter des dates" 
                          className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                        />
                        <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                      </div>
                      <div className="relative flex-1">
                        <Clock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                        <Input 
                          type="time" 
                          placeholder="Ajouter l'heure" 
                          className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                        />
                        <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Until Section */}
                <div className="p-3 sm:p-4 lg:p-5 relative">
                  <div className="absolute left-0 top-6 bottom-6 sm:top-6 sm:bottom-6 lg:top-8 lg:bottom-8 w-px bg-gray-200 hidden sm:block"></div>
                  <div className="space-y-1.5 sm:space-y-2 lg:space-y-1.5">
                    <label className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wide">Au</label>
                    <div className="flex gap-2 sm:gap-2">
                      <div className="relative flex-1">
                        <Calendar className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                        <Input 
                          type="date" 
                          placeholder="Ajouter des dates" 
                          className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                        />
                        <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                      </div>
                      <div className="relative flex-1">
                        <Clock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400" />
                        <Input 
                          type="time" 
                          placeholder="Ajouter l'heure" 
                          className="pl-10 sm:pl-11 h-11 sm:h-12 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-base font-medium" 
                        />
                        <ChevronDown className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Search Button */}
                <div className="p-3 sm:p-4 lg:p-5 flex items-end sm:col-span-2 lg:col-span-1">
                  <Button 
                    size="lg" 
                    className="h-11 sm:h-12 px-6 sm:px-8 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-xl text-sm sm:text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Search className="h-5 w-5 sm:h-5 sm:w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
