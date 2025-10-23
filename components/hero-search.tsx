"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search } from "lucide-react"

export function HeroSearch() {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[url('/luxury-car-dashboard.png')] bg-cover bg-center opacity-20" />
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">Find your perfect ride</h1>
          <p className="text-lg md:text-xl text-primary-foreground/90">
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
        </div>
      </div>
    </section>
  )
}
