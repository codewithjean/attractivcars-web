"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Play, Clock, ChevronDown } from "lucide-react"

export function HeroSearch() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="bg-primary text-primary-foreground overflow-hidden rounded-lg">
        <section className="relative py-8 sm:py-10 md:py-12 lg:py-16">
          <div className="absolute inset-0 bg-[url('/luxury-car-dashboard.png')] bg-cover bg-center opacity-20" />
          <div className="relative">
        <div className="max-w-2xl sm:max-w-3xl mx-auto text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-balance">Trouvez votre véhicule parfait</h1>
          <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90">
            Louez des voitures auprès d'hôtes locaux de confiance, où que vous alliez
          </p>
        </div>

          <div className="w-full max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] divide-y sm:divide-y-0 [&>*:nth-child(3)]:border-r-0">
              {/* Where Section */}
              <div className="p-3 sm:p-2 lg:p-3 sm:col-span-2 lg:col-span-1">
                <div className="space-y-1.5 sm:space-y-1 lg:space-y-0.5">
                  <label className="text-xs sm:text-xs lg:text-xs font-semibold text-gray-500 uppercase tracking-wide">Où</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 sm:left-2 lg:left-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2.5 lg:w-2.5 text-gray-400" />
                    <Input 
                      placeholder="Ville, aéroport, adresse ou hôtel" 
                      className="pl-10 sm:pl-8 lg:pl-6 h-10 sm:h-8 lg:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-sm lg:text-xs font-medium" 
                    />
                  </div>
                </div>
              </div>
              
              {/* From Section */}
              <div className="p-3 sm:p-2 lg:p-3 relative">
                <div className="absolute left-0 top-6 bottom-6 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                <div className="space-y-1.5 sm:space-y-1 lg:space-y-0.5">
                  <label className="text-xs sm:text-xs lg:text-xs font-semibold text-gray-500 uppercase tracking-wide">Du</label>
                  <div className="flex gap-2 sm:gap-1 lg:gap-0.5">
                    <div className="relative flex-1">
                      <Calendar className="absolute left-3 sm:left-2 lg:left-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                      <Input 
                        type="date" 
                        placeholder="Ajouter des dates" 
                        className="pl-10 sm:pl-8 lg:pl-5 h-10 sm:h-8 lg:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-sm lg:text-xs font-medium" 
                      />
                      <ChevronDown className="absolute right-3 sm:right-2 lg:right-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                    </div>
                    <div className="relative flex-1">
                      <Clock className="absolute left-3 sm:left-2 lg:left-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                      <Input 
                        type="time" 
                        placeholder="Ajouter l'heure" 
                        className="pl-10 sm:pl-8 lg:pl-5 h-10 sm:h-8 lg:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-sm lg:text-xs font-medium" 
                      />
                      <ChevronDown className="absolute right-3 sm:right-2 lg:right-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Until Section */}
              <div className="p-3 sm:p-2 lg:p-3 relative">
                <div className="absolute left-0 top-6 bottom-6 sm:top-4 sm:bottom-4 lg:top-4 lg:bottom-4 w-px bg-gray-200 hidden sm:block"></div>
                <div className="space-y-1.5 sm:space-y-1 lg:space-y-0.5">
                  <label className="text-xs sm:text-xs lg:text-xs font-semibold text-gray-500 uppercase tracking-wide">Au</label>
                  <div className="flex gap-2 sm:gap-1 lg:gap-0.5">
                    <div className="relative flex-1">
                      <Calendar className="absolute left-3 sm:left-2 lg:left-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                      <Input 
                        type="date" 
                        placeholder="Ajouter des dates" 
                        className="pl-10 sm:pl-8 lg:pl-5 h-10 sm:h-8 lg:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-sm lg:text-xs font-medium" 
                      />
                      <ChevronDown className="absolute right-3 sm:right-2 lg:right-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                    </div>
                    <div className="relative flex-1">
                      <Clock className="absolute left-3 sm:left-2 lg:left-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                      <Input 
                        type="time" 
                        placeholder="Ajouter l'heure" 
                        className="pl-10 sm:pl-8 lg:pl-5 h-10 sm:h-8 lg:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-sm lg:text-xs font-medium" 
                      />
                      <ChevronDown className="absolute right-3 sm:right-2 lg:right-1.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-3 sm:w-3 lg:h-2 lg:w-2 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Search Button */}
              <div className="p-3 sm:p-2 lg:p-3 flex items-end sm:col-span-2 lg:col-span-1">
                <Button 
                  size="lg" 
                  className="h-10 sm:h-8 lg:h-7 px-6 sm:px-4 lg:px-3 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-lg sm:rounded-lg lg:rounded-md text-sm sm:text-sm lg:text-xs"
                >
                  <Search className="h-4 w-4 sm:h-3 sm:w-3 lg:h-2.5 lg:w-2.5" />
                </Button>
              </div>
            </div>
          </div>
         
         {/* CTA Button outside search form */}
         <div className="mt-6 text-center">
           <Button 
             variant="outline" 
             size="lg" 
             className="bg-black text-white border-black hover:bg-gray-800 rounded-lg px-6 py-3"
           >
             <Play className="h-5 w-5 mr-2" />
             Découvrez DriveShare
           </Button>
         </div>
          </div>
        </section>
      </div>
    </div>
  )
}
