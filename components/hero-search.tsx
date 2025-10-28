"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Play } from "lucide-react"

export function HeroSearch() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="bg-primary text-primary-foreground overflow-hidden rounded-lg">
        <section className="relative py-8 sm:py-10 md:py-12 lg:py-16">
          <div className="absolute inset-0 bg-[url('/luxury-car-dashboard.png')] bg-cover bg-center opacity-20" />
          <div className="relative">
        <div className="max-w-2xl sm:max-w-3xl mx-auto text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-balance">Find your perfect ride</h1>
          <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90">
            Rent cars from trusted local hosts, anywhere you go
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-background rounded-lg shadow-2xl p-3 sm:p-4 md:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] gap-2 sm:gap-3">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              <Input placeholder="City, airport, address or hotel" className="pl-8 sm:pl-10 h-10 sm:h-12 text-foreground text-sm sm:text-base" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              <Input type="date" placeholder="From" className="pl-8 sm:pl-10 h-10 sm:h-12 text-foreground text-sm sm:text-base" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              <Input type="date" placeholder="Until" className="pl-8 sm:pl-10 h-10 sm:h-12 text-foreground text-sm sm:text-base" />
            </div>
            <Button size="lg" className="h-10 sm:h-12 px-4 sm:px-8 text-sm sm:text-base">
              <Search className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Search</span>
            </Button>
          </div>
          
          {/* CTA Button below search form */}
          <div className="mt-4 sm:mt-6 text-center">
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-black text-white border-black hover:bg-gray-800 rounded-lg px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base"
            >
              <Play className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Get to know DriveShare</span>
              <span className="sm:hidden">Learn More</span>
            </Button>
          </div>
        </div>
          </div>
        </section>
      </div>
    </div>
  )
}
