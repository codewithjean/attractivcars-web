import { CarCard } from "@/components/car-card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const featuredCars = [
  {
    id: 1,
    name: "Buick Encore GX",
    year: 2021,
    rating: 4.8,
    trips: 89,
    price: 45000,
    price2Plus: 40000,
    image: "/bmw-x5-suv.png",
    location: "Abidjan, Côte d'Ivoire",
    color: "#DC2626",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 2,
    name: "Nissan Kicks S",
    year: 2020,
    rating: 4.7,
    trips: 156,
    price: 38000,
    price2Plus: 34000,
    image: "/mazda-cx5-suv.jpg",
    location: "Abidjan, Côte d'Ivoire",
    color: "#1F2937",
    passengers: 5,
    transmission: "CVT",
    fuel: "Gasoline"
  },
  {
    id: 3,
    name: "Chevrolet Trax LT",
    year: 2020,
    rating: 4.6,
    trips: 134,
    price: 42000,
    price2Plus: 38000,
    image: "/honda-civic-sedan.png",
    location: "Abidjan, Côte d'Ivoire",
    color: "#DC2626",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 4,
    name: "Chevrolet Trax LT",
    year: 2020,
    rating: 4.6,
    trips: 98,
    price: 42000,
    price2Plus: 38000,
    image: "/toyota-camry-sedan.png",
    location: "Abidjan, Côte d'Ivoire",
    color: "#2563EB",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
]

const affordableCars = [
  {
    id: 5,
    name: "Dodge Journey",
    year: 2019,
    rating: 4.5,
    trips: 203,
    price: 35000,
    price2Plus: 32000,
    image: "/mercedes-c-class-sedan.jpg",
    location: "Abidjan, Côte d'Ivoire",
    color: "#F9FAFB",
    passengers: 7,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 6,
    name: "Dodge Journey",
    year: 2018,
    rating: 4.4,
    trips: 178,
    price: 32000,
    price2Plus: 29000,
    image: "/hyundai-elantra-sedan.jpg",
    location: "Abidjan, Côte d'Ivoire",
    color: "#1F2937",
    passengers: 7,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 7,
    name: "Hyundai Kona",
    year: 2019,
    rating: 4.7,
    trips: 145,
    price: 40000,
    price2Plus: 36000,
    image: "/tesla-model-3-exterior.jpg",
    location: "Abidjan, Côte d'Ivoire",
    color: "#EA580C",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 8,
    name: "Hyundai GT",
    year: 2019,
    rating: 4.6,
    trips: 167,
    price: 38000,
    price2Plus: 34000,
    image: "/classic-porsche-911.png",
    location: "Abidjan, Côte d'Ivoire",
    color: "#EC4899",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 9,
    name: "Chevrolet Malibu",
    year: 2020,
    rating: 4.8,
    trips: 189,
    price: 45000,
    price2Plus: 40000,
    image: "/luxury-car-dashboard.png",
    location: "Abidjan, Côte d'Ivoire",
    color: "#1F2937",
    passengers: 5,
    transmission: "Automatic",
    fuel: "Gasoline"
  },
  {
    id: 10,
    name: "Nissan Versa",
    year: 2020,
    rating: 4.5,
    trips: 156,
    price: 30000,
    price2Plus: 27000,
    image: "/placeholder.jpg",
    location: "Abidjan, Côte d'Ivoire",
    color: "#F9FAFB",
    passengers: 5,
    transmission: "CVT",
    fuel: "Gasoline"
  },
]

export function CarListings() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 space-y-12 sm:space-y-16">
      <section>
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Flotte Eco+
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              Modèles à très faible consommation, fiables et abordables.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Flotte Confort+
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              SUV ou berlines spacieuses, sièges confortables, climatisation premium.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {affordableCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Flotte Prestige+
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              Véhicules haut de gamme américains, finition premium, confort maximal.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </section>
    </div>
  )
}