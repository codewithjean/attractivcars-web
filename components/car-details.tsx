"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { GalleryModal } from "@/components/gallery-modal"
import { GalleryFrameModal } from "@/components/gallery-frame-modal"
import {
  Star,
  Heart,
  Users,
  Fuel,
  Gauge,
  Settings,
  MapPin,
  Check,
  Shield,
  CreditCard,
  Car,
  Info,
  Share2,
  Twitter,
  Mail,
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react"

// Sample car data - in production, this would come from an API
// This maps to the cars in car-listings.tsx
const getCarData = (id: string) => {
  const carMapping: Record<string, any> = {
    "1": {
      name: "Buick Encore GX",
      year: 2021,
      trim: "Preferred",
      rating: 4.8,
      trips: 89,
      originalPrice: 45000,
      currentPrice: 42000,
      image: "/bmw-x5-suv.png",
      passengers: 5,
      fuelType: "Essence (Regular)",
      mpg: 28,
      transmission: "Automatic transmission",
    },
    "2": {
      name: "Nissan Kicks S",
      year: 2020,
      trim: "S",
      rating: 4.7,
      trips: 156,
      originalPrice: 38000,
      currentPrice: 36000,
      image: "/mazda-cx5-suv.jpg",
      passengers: 5,
      fuelType: "Essence (Regular)",
      mpg: 31,
      transmission: "CVT",
    },
    "3": {
      name: "Chevrolet Trax LT",
      year: 2020,
      trim: "LT",
      rating: 4.6,
      trips: 134,
      originalPrice: 42000,
      currentPrice: 40000,
      image: "/honda-civic-sedan.png",
      passengers: 5,
      fuelType: "Essence (Regular)",
      mpg: 27,
      transmission: "Automatic transmission",
    },
  }

  // Default car data
  const defaultCar = {
    id: id,
    name: "Honda Ridgeline",
    year: 2025,
    trim: "RTL",
    rating: 5.0,
    trips: 8,
    originalPrice: 325,
    currentPrice: 312,
    image: "/bmw-x5-suv.png",
    passengers: 5,
    fuelType: "Essence (Regular)",
    mpg: 21,
    transmission: "Automatic transmission",
    location: "Abidjan, Côte d'Ivoire",
    host: {
      name: "NCY",
      rating: 4.9,
      trips: 690,
      joinedDate: "Jun 2024",
      avatar: "/placeholder.jpg",
    },
    safetyFeatures: [
      "Adaptive cruise control",
      "All-wheel drive",
      "Backup camera",
      "Blind spot warning",
    ],
    deviceConnectivity: [
      "Bluetooth",
      "USB charger",
      "USB input",
    ],
    totalFeatures: 14,
    distanceIncluded: 900,
    distanceFee: 0.30,
    insuranceProvider: "Travelers",
    images: [
      "/bmw-x5-suv.png",
      "/mazda-cx5-suv.jpg",
      "/honda-civic-sedan.png",
      "/toyota-camry-sedan.png",
      "/mercedes-c-class-sedan.jpg",
      "/hyundai-elantra-sedan.jpg",
      "/tesla-model-3-exterior.jpg",
      "/classic-porsche-911.png",
    ],
  }

  // Merge with mapped data if available
  const carData = carMapping[id] || {}
  const car = {
    ...defaultCar,
    ...carData,
    id: id,
    location: carData.location || defaultCar.location,
    host: defaultCar.host,
    safetyFeatures: defaultCar.safetyFeatures,
    deviceConnectivity: defaultCar.deviceConnectivity,
    totalFeatures: defaultCar.totalFeatures,
    distanceIncluded: defaultCar.distanceIncluded,
    distanceFee: defaultCar.distanceFee,
    insuranceProvider: defaultCar.insuranceProvider,
    images: carData.images || defaultCar.images,
  }

  // Ensure we have enough images
  while (car.images.length < 12) {
    car.images.push(...car.images.slice(0, Math.min(12 - car.images.length, car.images.length)))
  }

  return car
}

interface CarDetailsProps {
  carId: string
}

export function CarDetails({ carId }: CarDetailsProps) {
  const car = getCarData(carId)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  // Default dates set to next week
  const nextWeek = new Date()
  nextWeek.setDate(nextWeek.getDate() + 7)
  const endDate = new Date(nextWeek)
  endDate.setDate(endDate.getDate() + 3)
  
  const formatDate = (date: Date) => date.toISOString().split('T')[0]
  const [tripStartDate, setTripStartDate] = useState(formatDate(nextWeek))
  const [tripStartTime, setTripStartTime] = useState("10:00")
  const [tripEndDate, setTripEndDate] = useState(formatDate(endDate))
  const [tripEndTime, setTripEndTime] = useState("10:00")

  const displayedImages = car.images.slice(0, 3)
  const [isGalleryFrameOpen, setIsGalleryFrameOpen] = useState(false)
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)

  // Open gallery frame when clicking on main image or thumbnails
  const openGalleryFrame = () => {
    setIsGalleryFrameOpen(true)
  }

  // Open gallery modal from frame (called internally by GalleryFrameModal)
  const openGalleryModal = (index: number) => {
    setGalleryIndex(index)
    setIsGalleryModalOpen(true)
    setIsGalleryFrameOpen(false) // Close frame when opening modal
  }


  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <div className="sticky top-0 z-30 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center gap-4 h-16">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1" />
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
              />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        {/* Image Gallery - Mobile First */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-2 mb-6 sm:mb-8 mt-4 sm:mt-6 items-start">
          {/* Main Image - Height matches combined height of 2 thumbnails + gap */}
          <div 
            className="relative rounded-xl lg:rounded-tl-xl lg:rounded-bl-xl lg:rounded-tr-none lg:rounded-br-none overflow-hidden bg-gray-100 cursor-pointer hover:opacity-95 transition-opacity group" 
            style={{
              aspectRatio: '16/10.15'
            }}
            onClick={openGalleryFrame}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openGalleryFrame()
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="View image in gallery"
          >
            <Image
              src={car.images[selectedImage] || car.image}
              alt={`${car.name} ${car.year}`}
              fill
              className="object-cover"
              priority
            />
            {/* "Voir photos" overlay for mobile - only shows when thumbnails are hidden - positioned on bottom-right */}
            <div className="lg:hidden absolute bottom-3 right-3 pointer-events-none">
              <div className="bg-white/90 hover:bg-white text-gray-900 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 pointer-events-auto shadow-md">
                <Camera className="h-4 w-4" />
                <span className="text-sm font-medium">Voir {car.images.length} photos</span>
              </div>
            </div>
          </div>

          {/* Thumbnail Gallery - Hidden on mobile, shown on lg+ */}
          <div className="hidden lg:flex flex-col gap-2">
            {/* Upper right thumbnail */}
            <div
              className="relative aspect-[16/10] rounded-tr-xl overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity group"
              onClick={openGalleryFrame}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openGalleryFrame()
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View image in gallery"
            >
              <Image
                src={displayedImages[0] || car.image}
                alt={`${car.name} view 1`}
                fill
                className="object-cover"
              />
              <div className="absolute top-3 right-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFavorite(!isFavorite)
                  }}
                >
                  <Heart
                    className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                  />
                </Button>
              </div>
            </div>
            {/* Bottom right thumbnail with "View X photos" overlay */}
            <div 
              className="relative aspect-[16/10] rounded-br-xl overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity group"
              onClick={openGalleryFrame}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openGalleryFrame()
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View all images in gallery"
            >
              <Image
                src={displayedImages[2] || car.images[2] || car.image}
                alt={`${car.name} view 3`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                <div className="bg-white/90 hover:bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center gap-2 pointer-events-auto">
                  <Camera className="h-4 w-4" />
                  <span>Voir {car.images.length} photos</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout - Mobile First */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Left Column - Car Details */}
          <div className="space-y-6 sm:space-y-8">
            {/* Car Title & Basic Info */}
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                {car.name} {car.year}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 mb-3 sm:mb-4">{car.trim}</p>
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm sm:text-base font-semibold text-gray-900">{car.rating}</span>
                </div>
                <span className="text-xs sm:text-sm text-gray-600">({car.trips} voyage{car.trips > 1 ? 's' : ''})</span>
              </div>

              {/* Key Features */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-gray-700">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>{car.passengers} places</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Fuel className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="truncate">{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Gauge className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>{car.mpg} MPG</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="truncate">{car.transmission}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Hosted by */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Hébergé par
              </h2>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative h-12 w-12 sm:h-16 sm:w-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <Image
                    src={car.host.avatar}
                    alt={car.host.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{car.host.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{car.host.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {car.host.trips} voyage{car.host.trips > 1 ? 's' : ''} - Inscrit en {car.host.joinedDate}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Vehicle features */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Caractéristiques du véhicule
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2 sm:mb-3">Sécurité</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {car.safetyFeatures.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2 sm:mb-3">
                    Connectivité des appareils
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {car.deviceConnectivity.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Voir toutes les {car.totalFeatures} fonctionnalités
                </Button>
              </div>
            </div>

            <Separator />

            {/* Included in the price */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Inclus dans le prix
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2 sm:mb-3">Confort</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Évitez le comptoir de location
                        </p>
                        <p className="text-sm text-gray-600">
                          Utilisez l'application pour les instructions de récupération et de retour
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Ajoutez des conducteurs supplémentaires gratuitement
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Délai de grâce de retour de 30 minutes
                        </p>
                        <p className="text-sm text-gray-600">
                          Pas besoin de prolonger votre voyage sauf si vous avez plus de 30 minutes de retard
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2 sm:mb-3">Tranquillité d'esprit</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Pas besoin de laver la voiture avant de la rendre, mais veuillez
                          garder le véhicule propre.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Accès à une assistance routière de base
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Support client 24/7
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Extras */}
            <div>
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Extras</h2>
                <Info className="h-4 w-4 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Ajoutez des extras optionnels à votre voyage lors du paiement
              </p>
              <div className="border rounded-xl p-4 hover:border-gray-400 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">
                      Kilométrage illimité
                    </h3>
                    <p className="text-sm text-gray-600">
                      Profitez d'une liberté totale avec notre extra Kilométrage illimité. Pour un
                      tarif journalier fixe, conduisez autant que vous le souhaitez sans vous soucier
                      des frais de kilométrage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Summary (Sticky on desktop) */}
          <div className="lg:sticky lg:top-16 h-fit">
            <div className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm bg-white space-y-4 sm:space-y-6">
              {/* Price Display */}
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xl sm:text-2xl line-through text-gray-400">
                    ${car.originalPrice}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    ${car.currentPrice} total
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-1">Before taxes</p>
                <p className="text-xs sm:text-sm text-green-600 font-medium">
                  {car.distanceIncluded} miles
                </p>
              </div>

              <Separator />

              {/* Your trip */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Votre voyage</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Début du voyage
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="date"
                        value={tripStartDate}
                        onChange={(e) => setTripStartDate(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm"
                      />
                      <input
                        type="time"
                        value={tripStartTime}
                        onChange={(e) => setTripStartTime(e.target.value)}
                        className="w-full sm:w-32 px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Fin du voyage
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="date"
                        value={tripEndDate}
                        onChange={(e) => setTripEndDate(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm"
                      />
                      <input
                        type="time"
                        value={tripEndTime}
                        onChange={(e) => setTripEndTime(e.target.value)}
                        className="w-full sm:w-32 px-3 py-2 border rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Lieu de prise et retour
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 border rounded-lg">
                      <MapPin className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-900 truncate">{car.location}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 ml-auto flex-shrink-0"
                      >
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Trip Savings */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Économies</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Réduction 3+ jours</span>
                  <span className="font-semibold text-gray-900">
                    {(car.originalPrice - car.currentPrice).toLocaleString()} FCFA
                  </span>
                </div>
              </div>

              {/* Continue Button */}
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base font-semibold py-4 sm:py-6 rounded-lg sm:rounded-xl">
                Continuer
              </Button>

              <Separator />

              {/* Cancellation policy */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                  Politique d'annulation
                </h3>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Annulation gratuite</p>
                    <p className="text-sm text-gray-600">
                      Remboursement complet avant le début du voyage
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Payment options */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Options de paiement</h3>
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">0 FCFA à payer maintenant</p>
                    <p className="text-sm text-gray-600">
                      Choisissez de payer plus tard à la caisse ou ajoutez une carte supplémentaire
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Distance included */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                  Distance incluse
                </h3>
                <div className="flex items-start gap-3">
                  <Car className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {car.distanceIncluded} km
                    </p>
                    <p className="text-sm text-gray-600">
                      {car.distanceFee.toFixed(0)} FCFA/km pour les kilomètres supplémentaires
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Insurance & Protection */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                  Assurance et protection
                </h3>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900">
                      Assurance via {car.insuranceProvider}
                    </p>
                    <Info className="h-4 w-4 text-gray-500" />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Add to favorites */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart
                  className={`h-5 w-5 mr-2 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                />
                Ajouter aux favoris
              </Button>

              {/* Share Options */}
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Mail className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              {/* Report Listing */}
              <Button
                variant="ghost"
                className="w-full text-sm text-gray-600 hover:text-gray-900"
              >
                Signaler cette annonce
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Frame Modal - Shows all photos in pattern */}
      <GalleryFrameModal
        images={car.images}
        isOpen={isGalleryFrameOpen}
        onClose={() => setIsGalleryFrameOpen(false)}
        carName={car.name}
        carYear={car.year}
        carRating={car.rating}
      />

      {/* Full-Screen Gallery Modal - Opens from frame */}
      <GalleryModal
        images={car.images}
        isOpen={isGalleryModalOpen}
        onClose={() => setIsGalleryModalOpen(false)}
        initialIndex={galleryIndex}
      />
    </div>
  )
}

