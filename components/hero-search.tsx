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

         <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
             {/* Where Section */}
             <div className="p-2 sm:p-1.5 lg:p-2 sm:col-span-2 lg:col-span-1">
               <div className="space-y-1 sm:space-y-0.5">
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Where</label>
                 <div className="relative">
                   <MapPin className="absolute left-2 sm:left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2.5 sm:w-2.5 text-gray-400" />
                   <Input 
                     placeholder="City, airport, address or hotel" 
                     className="pl-7 sm:pl-6 h-8 sm:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-xs font-medium" 
                   />
                 </div>
               </div>
             </div>
             
             {/* From Section */}
             <div className="p-2 sm:p-1.5 lg:p-2 relative">
               <div className="absolute left-0 top-2 bottom-2 w-px bg-gray-200 hidden sm:block"></div>
               <div className="space-y-1 sm:space-y-0.5">
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">From</label>
                 <div className="flex gap-1 sm:gap-0.5">
                   <div className="relative flex-1">
                     <Calendar className="absolute left-2 sm:left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                     <Input 
                       type="date" 
                       placeholder="Add dates" 
                       className="pl-7 sm:pl-5 h-8 sm:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-xs font-medium" 
                     />
                     <ChevronDown className="absolute right-2 sm:right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                   </div>
                   <div className="relative flex-1">
                     <Clock className="absolute left-2 sm:left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                     <Input 
                       type="time" 
                       placeholder="Add time" 
                       className="pl-7 sm:pl-5 h-8 sm:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-xs font-medium" 
                     />
                     <ChevronDown className="absolute right-2 sm:right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                   </div>
                 </div>
               </div>
             </div>
             
             {/* Until Section */}
             <div className="p-2 sm:p-1.5 lg:p-2 relative">
               <div className="absolute left-0 top-2 bottom-2 w-px bg-gray-200 hidden sm:block"></div>
               <div className="space-y-1 sm:space-y-0.5">
                 <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Until</label>
                 <div className="flex gap-1 sm:gap-0.5">
                   <div className="relative flex-1">
                     <Calendar className="absolute left-2 sm:left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                     <Input 
                       type="date" 
                       placeholder="Add dates" 
                       className="pl-7 sm:pl-5 h-8 sm:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-xs font-medium" 
                     />
                     <ChevronDown className="absolute right-2 sm:right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                   </div>
                   <div className="relative flex-1">
                     <Clock className="absolute left-2 sm:left-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                     <Input 
                       type="time" 
                       placeholder="Add time" 
                       className="pl-7 sm:pl-5 h-8 sm:h-7 text-foreground border-0 focus:ring-0 bg-transparent text-sm sm:text-xs font-medium" 
                     />
                     <ChevronDown className="absolute right-2 sm:right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 sm:h-2 sm:w-2 text-gray-400" />
                   </div>
                 </div>
               </div>
             </div>
             
             {/* Search Button */}
             <div className="p-2 sm:p-1.5 lg:p-2 flex items-end sm:col-span-2 lg:col-span-1">
               <Button 
                 size="lg" 
                 className="h-8 sm:h-7 px-4 sm:px-3 bg-primary hover:bg-primary/90 w-full sm:w-auto rounded-lg sm:rounded-md text-sm sm:text-xs"
               >
                 <Search className="h-3 w-3 sm:h-2.5 sm:w-2.5" />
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
