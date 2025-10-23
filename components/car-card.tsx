import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

interface CarCardProps {
  name: string
  year: number
  rating: number
  trips: number
  price: number
  image: string
  location: string
}

export function CarCard({ name, year, rating, trips, price, image, location }: CarCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${name} ${year}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg leading-tight">
              {name} {year}
            </h3>
            <p className="text-sm text-muted-foreground">{location}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="font-medium text-sm">{rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">({trips} trips)</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold">${price}</span>
          <span className="text-sm text-muted-foreground">/day</span>
        </div>
      </CardContent>
    </Card>
  )
}
