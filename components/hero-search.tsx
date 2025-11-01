"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Play, Clock, ChevronDown, Car, Menu, UserCircle, Handshake } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"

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
      <div ref={heroRef} data-hero-section className="w-full mt-6 sm:mt-8">
        {/* Container aligned with main body content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="bg-primary text-primary-foreground overflow-hidden rounded-2xl">
            <section className="relative py-7 sm:py-9 md:py-11 lg:py-14">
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
                      <div className="p-2 sm:p-3 lg:p-3 sm:col-span-2 lg:col-span-1">
                        <div className="space-y-1 sm:space-y-1.5">
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Où</label>
                          <div className="relative">
                            <MapPin className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                            <Input 
                              placeholder="Ville, aéroport, adresse ou hôtel" 
                              className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* From Section */}
                      <div className="p-2 sm:p-3 lg:p-3 relative">
                        <div className="absolute left-0 top-4 bottom-4 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                        <div className="space-y-1 sm:space-y-1.5">
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Du</label>
                          <div className="flex gap-1.5 sm:gap-2">
                            <div className="relative flex-1">
                              <Calendar className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="date" 
                                placeholder="Ajouter des dates" 
                                className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                              />
                              <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                            <div className="relative flex-1">
                              <Clock className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="time" 
                                placeholder="Ajouter l'heure" 
                                className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                              />
                              <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Until Section */}
                      <div className="p-2 sm:p-3 lg:p-3 relative">
                        <div className="absolute left-0 top-4 bottom-4 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                        <div className="space-y-1 sm:space-y-1.5">
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Au</label>
                          <div className="flex gap-1.5 sm:gap-2">
                            <div className="relative flex-1">
                              <Calendar className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="date" 
                                placeholder="Ajouter des dates" 
                                className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                              />
                              <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                            <div className="relative flex-1">
                              <Clock className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                              <Input 
                                type="time" 
                                placeholder="Ajouter l'heure" 
                                className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                              />
                              <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Search Button */}
                      <div className="p-2 sm:p-3 lg:p-3 flex items-end sm:col-span-2 lg:col-span-1">
                        <Button 
                          size="lg" 
                          className="h-9 sm:h-10 px-4 sm:px-5 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-xl text-xs sm:text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Search className="h-4 w-4 sm:h-4 sm:w-4" />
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
      </div>
      
      {/* Combined Sticky Bar - Logo + Search + Sign In */}
      {isSticky && (
        <div className="fixed top-0 z-40 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 py-3 sm:py-3.5">
              {/* Logo */}
              <Link 
                href="/" 
                className="flex items-center gap-2 font-bold text-base sm:text-lg text-gray-900 hover:text-blue-600 transition-colors duration-300 flex-shrink-0"
              >
                <div className="relative p-1.5 sm:p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg sm:rounded-xl shadow-md">
                  <Car className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="tracking-tight hidden sm:inline">DriveShare</span>
              </Link>
              
              {/* Search Bar - Compact, max-width 1200px */}
              <div className="flex-1 flex justify-center">
                <div className="w-full max-w-[1200px] bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] divide-y sm:divide-y-0 [&>*:nth-child(3)]:border-r-0">
                    {/* Where Section */}
                    <div className="p-2 sm:p-3 lg:p-3 sm:col-span-2 lg:col-span-1">
                      <div className="space-y-1 sm:space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Où</label>
                        <div className="relative">
                          <MapPin className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                          <Input 
                            placeholder="Ville, aéroport, adresse ou hôtel" 
                            className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                          />
                        </div>
                      </div>
                    </div>
                    
                    {/* From Section */}
                    <div className="p-2 sm:p-3 lg:p-3 relative">
                      <div className="absolute left-0 top-4 bottom-4 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                      <div className="space-y-1 sm:space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Du</label>
                        <div className="flex gap-1.5 sm:gap-2">
                          <div className="relative flex-1">
                            <Calendar className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                            <Input 
                              type="date" 
                              placeholder="Ajouter des dates" 
                              className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                            />
                            <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="relative flex-1">
                            <Clock className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                            <Input 
                              type="time" 
                              placeholder="Ajouter l'heure" 
                              className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                            />
                            <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Until Section */}
                    <div className="p-2 sm:p-3 lg:p-3 relative">
                      <div className="absolute left-0 top-4 bottom-4 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                      <div className="space-y-1 sm:space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Au</label>
                        <div className="flex gap-1.5 sm:gap-2">
                          <div className="relative flex-1">
                            <Calendar className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                            <Input 
                              type="date" 
                              placeholder="Ajouter des dates" 
                              className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                            />
                            <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="relative flex-1">
                            <Clock className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                            <Input 
                              type="time" 
                              placeholder="Ajouter l'heure" 
                              className="pl-9 sm:pl-10 h-9 sm:h-10 text-foreground border-0 focus:ring-0 bg-transparent text-xs sm:text-sm font-medium" 
                            />
                            <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Search Button */}
                    <div className="p-2 sm:p-3 lg:p-3 flex items-end sm:col-span-2 lg:col-span-1">
                      <Button 
                        size="lg" 
                        className="h-9 sm:h-10 px-4 sm:px-5 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-xl text-xs sm:text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <Search className="h-4 w-4 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Sign In Icon */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button 
                  variant="ghost" 
                  size="default" 
                  className="text-gray-700 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 rounded-xl p-3 sm:p-3.5 flex items-center gap-2 sm:gap-2.5 shadow-sm hover:shadow-lg backdrop-blur-sm"
                >
                  <Menu className="h-6 w-6 sm:h-7 sm:w-7" />
                  <UserCircle className="h-6 w-6 sm:h-7 sm:w-7" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
