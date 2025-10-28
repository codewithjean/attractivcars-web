import { CarCard } from "@/components/car-card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const featuredCars = [
  {
    id: 1,
    name: "Tesla Model 3",
    year: 2024,
    rating: 4.95,
    trips: 127,
    price: 89,
    image: "/tesla-model-3-exterior.jpg",
    location: "San Francisco, CA",
  },
  {
    id: 2,
    name: "BMW X5",
    year: 2023,
    rating: 4.88,
    trips: 94,
    price: 125,
    image: "/bmw-x5-suv.png",
    location: "Los Angeles, CA",
  },
  {
    id: 3,
    name: "Mercedes-Benz C-Class",
    year: 2024,
    rating: 4.92,
    trips: 156,
    price: 95,
    image: "/mercedes-c-class-sedan.jpg",
    location: "Miami, FL",
  },
  {
    id: 4,
    name: "Porsche 911",
    year: 2023,
    rating: 5.0,
    trips: 43,
    price: 299,
    image: "/classic-porsche-911.png",
    location: "Austin, TX",
  },
]

const affordableCars = [
  {
    id: 5,
    name: "Honda Civic",
    year: 2023,
    rating: 4.85,
    trips: 203,
    price: 45,
    image: "/honda-civic-sedan.png",
    location: "Seattle, WA",
  },
  {
    id: 6,
    name: "Toyota Camry",
    year: 2024,
    rating: 4.9,
    trips: 178,
    price: 52,
    image: "/toyota-camry-sedan.png",
    location: "Denver, CO",
  },
  {
    id: 7,
    name: "Mazda CX-5",
    year: 2023,
    rating: 4.87,
    trips: 145,
    price: 68,
    image: "/mazda-cx5-suv.jpg",
    location: "Portland, OR",
  },
  {
    id: 8,
    name: "Hyundai Elantra",
    year: 2024,
    rating: 4.82,
    trips: 167,
    price: 42,
    image: "/hyundai-elantra-sedan.jpg",
    location: "Phoenix, AZ",
  },
]

export function CarListings() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 space-y-12 sm:space-y-16">
      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Premium rentals near you</h2>
          <div className="flex gap-1 sm:gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10">
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10">
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Affordable everyday cars</h2>
          <div className="flex gap-1 sm:gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10">
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 sm:h-10 sm:w-10">
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {affordableCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>
    </div>
  )
}
