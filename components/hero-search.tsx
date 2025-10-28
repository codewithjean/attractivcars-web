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
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-balance">Find your perfect ride</h1>
          <p className="text-sm sm:text-base md:text-lg text-primary-foreground/90">
            Rent cars from trusted local hosts, anywhere you go
          </p>
        </div>

         <div className="max-w-5xl mx-auto bg-background rounded-lg shadow-2xl p-4 sm:p-6">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] gap-4 divide-x-0 lg:divide-x divide-gray-200">
             {/* Where Section */}
             <div className="space-y-2 sm:col-span-2 lg:col-span-1">
               <label className="text-sm font-medium text-muted-foreground">Where</label>
               <div className="relative">
                 <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 <Input placeholder="City, airport, address or hotel" className="pl-10 h-12 text-foreground" />
               </div>
             </div>
             
             {/* From Section */}
             <div className="space-y-2">
               <label className="text-sm font-medium text-muted-foreground">From</label>
               <div className="flex gap-2">
                 <div className="relative flex-1">
                   <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                   <Input type="date" placeholder="Add dates" className="pl-10 h-12 text-foreground" />
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 </div>
                 <div className="relative flex-1">
                   <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                   <Input type="time" placeholder="Add time" className="pl-10 h-12 text-foreground" />
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 </div>
               </div>
             </div>
             
             {/* Until Section */}
             <div className="space-y-2">
               <label className="text-sm font-medium text-muted-foreground">Until</label>
               <div className="flex gap-2">
                 <div className="relative flex-1">
                   <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                   <Input type="date" placeholder="Add dates" className="pl-10 h-12 text-foreground" />
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 </div>
                 <div className="relative flex-1">
                   <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                   <Input type="time" placeholder="Add time" className="pl-10 h-12 text-foreground" />
                   <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 </div>
               </div>
             </div>
             
             {/* Search Button */}
             <div className="flex items-end sm:col-span-2 lg:col-span-1">
               <Button size="lg" className="h-12 px-6 bg-primary hover:bg-primary/90 w-full sm:w-auto">
                 <Search className="h-5 w-5" />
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
             Get to know DriveShare
           </Button>
         </div>
          </div>
        </section>
      </div>
    </div>
  )
}
