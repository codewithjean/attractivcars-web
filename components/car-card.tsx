import { Card, CardContent } from "@/components/ui/card"
import { Star, Users, Calendar, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface CarCardProps {
  id?: number | string
  name: string
  year: number
  rating: number
  trips: number
  price: number
  price2Plus: number
  image: string
  location: string
  color: string
  passengers: number
  transmission: string
  fuel: string
}

export function CarCard({ 
  id,
  name, 
  year, 
  rating, 
  trips, 
  price, 
  price2Plus,
  image, 
  location, 
  color,
  passengers,
  transmission,
  fuel
}: CarCardProps) {
  const cardContent = (
    <Card className="group relative overflow-hidden bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer border-0">
      {/* Gradient overlay for modern look */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-transparent to-purple-50/20 dark:from-blue-900/10 dark:to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Image container with modern styling */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
        <Image
          src={image || "/placeholder.jpg"}
          alt={`${name} ${year}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Color indicator */}
        <div className="absolute top-3 right-3">
          <div 
            className="w-4 h-4 rounded-full border-2 border-white shadow-lg"
            style={{ backgroundColor: color }}
          />
        </div>
        {/* Rating badge */}
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold text-gray-900 dark:text-white">{rating}</span>
        </div>
      </div>

      <CardContent className="p-4 sm:p-5 space-y-3">
        {/* Car name and year */}
        <div className="space-y-1">
          <h3 className="font-bold text-lg sm:text-xl leading-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {name} {year}
          </h3>
          <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
        </div>

        {/* Car specs */}
        <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{passengers} places</span>
          </div>
          <div className="w-1 h-1 bg-gray-400 rounded-full" />
          <span className="capitalize">{transmission === 'Automatic' ? 'Auto' : transmission === 'CVT' ? 'CVT' : transmission}</span>
          <div className="w-1 h-1 bg-gray-400 rounded-full" />
          <span className="capitalize">{fuel === 'Gasoline' ? 'Essence' : fuel === 'Diesel' ? 'Diesel' : fuel === 'Electric' ? 'Électrique' : fuel}</span>
        </div>

        {/* Pricing section */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {price.toLocaleString()} FCFA
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400 flex-shrink-0">/jour</span>
          </div>
          
          {/* 2+ days pricing */}
          <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-green-700 dark:text-green-300">2+ jours</span>
            </div>
            <span className="text-sm font-bold text-green-700 dark:text-green-300 whitespace-nowrap">
              {price2Plus.toLocaleString()} FCFA
            </span>
          </div>
        </div>

        {/* Trips count */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {trips} voyage{trips > 1 ? 's' : ''} complété{trips !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-green-600 dark:text-green-400">Disponible</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (id) {
    return (
      <Link href={`/cars/${id}`} className="block">
        {cardContent}
      </Link>
    )
  }

  return cardContent
}
