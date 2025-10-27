"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Play } from "lucide-react"

export function HeroSearch() {
  return (
    <div className="container mx-auto px-4">
      <div className="bg-primary text-primary-foreground overflow-hidden rounded-lg">
        <section className="relative py-12 md:py-16">
          <div className="absolute inset-0 bg-[url('/luxury-car-dashboard.png')] bg-cover bg-center opacity-20" />
          <div className="relative">
        <div className="max-w-3xl mx-auto text-center mb-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-3 text-balance">Find your perfect ride</h1>
          <p className="text-base md:text-lg text-primary-foreground/90">
            Rent cars from trusted local hosts, anywhere you go
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-background rounded-lg shadow-2xl p-4 md:p-6">
          <div className="grid md:grid-cols-[2fr_1fr_1fr_auto] gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="City, airport, address or hotel" className="pl-10 h-12 text-foreground" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input type="date" placeholder="From" className="pl-10 h-12 text-foreground" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input type="date" placeholder="Until" className="pl-10 h-12 text-foreground" />
            </div>
            <Button size="lg" className="h-12 px-8">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
          
          {/* CTA Button below search form */}
          <div className="mt-6 text-center">
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-black text-white border-black hover:bg-gray-800 rounded-lg px-6 py-3"
            >
              <Play className="h-5 w-5 mr-2" />
              Get to know DriveShare
            </Button>
          </div>
        </div>
          </div>
        </section>
      </div>
    </div>
  )
}
