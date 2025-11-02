"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GalleryModal } from "@/components/gallery-modal"
import { GalleryFrameModal } from "@/components/gallery-frame-modal"
import { Footer } from "@/components/footer"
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
  Menu,
  UserCircle,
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
    flotte: "Flotte Eco+",
    vehicleType: "Petite SUV",
    rating: 5.0,
    trips: 8,
    totalRatings: 59,
    originalPrice: 325,
    currentPrice: 312,
    image: "/bmw-x5-suv.png",
    passengers: 5,
    fuelType: "Essence (Regular)",
    mpg: 21,
    transmission: "Automatic transmission",
    location: "Abidjan, Côte d'Ivoire",
    ratingByTopic: {
      cleanliness: 5.0,
      maintenance: 4.9,
      communication: 5.0,
      convenience: 4.9,
      accuracy: 5.0,
    },
    reviews: [
      {
        name: "Marie K.",
        rating: 5,
        date: "Il y a 2 semaines",
        comment: "Excellent véhicule, très propre et en parfait état. Le processus de location était simple et rapide."
      },
      {
        name: "Jean B.",
        rating: 4,
        date: "Il y a 1 mois",
        comment: "Bonne expérience globale. La voiture était fiable pour notre voyage."
      },
      {
        name: "Sophie D.",
        rating: 5,
        date: "Il y a 3 semaines",
        comment: "Service impeccable et véhicule impeccablement entretenu. Je recommande vivement!"
      }
    ],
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
    flotte: carData.flotte || defaultCar.flotte,
    vehicleType: carData.vehicleType || defaultCar.vehicleType,
    reviews: defaultCar.reviews,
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
  const router = useRouter()
  const car = getCarData(carId)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState("apercu")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false) // TODO: Replace with actual auth state
  const menuRef = useRef<HTMLDivElement>(null)
  
  // Refs for scroll-to-section functionality
  const overviewRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const reviewsRef = useRef<HTMLDivElement>(null)
  const locationRef = useRef<HTMLDivElement>(null)

  // Check authentication status (in production, this would come from auth context)
  useEffect(() => {
    // Check if user is authenticated (e.g., from localStorage, cookie, or auth context)
    // For now, defaulting to false (not authenticated)
    const authStatus = false // Replace with actual auth check
    setIsAuthenticated(authStatus)
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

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
  const [pickupLocation, setPickupLocation] = useState(car.location)
  const [returnLocation, setReturnLocation] = useState(car.location)
  const [isReturnSameAsPickup, setIsReturnSameAsPickup] = useState(true)
  const [zone, setZone] = useState("abidjan")
  const [option, setOption] = useState("sans-chauffeur")
  const [pickupDelivery, setPickupDelivery] = useState(false)
  const [returnPickup, setReturnPickup] = useState(false)

  // Calculate number of days
  const calculateDays = () => {
    const start = new Date(tripStartDate)
    const end = new Date(tripEndDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays || 1
  }

  const rentalDays = calculateDays()
  const pricePerDay = car.currentPrice
  const baseTotal = pricePerDay * rentalDays
  const deliveryFee = pickupDelivery ? 5000 : 0
  const pickupFee = returnPickup ? 5000 : 0
  
  // Calculate chauffeur fee
  const chauffeurPricePerDay = option === "avec-chauffeur" 
    ? (zone === "abidjan" ? 10000 : 15000)
    : 0
  const chauffeurTotal = chauffeurPricePerDay * rentalDays
  
  const total = baseTotal + deliveryFee + pickupFee + chauffeurTotal
  const savings = (car.originalPrice - car.currentPrice) * rentalDays
  
  // Calculate taxes (15% for example)
  const taxes = Math.round(total * 0.15)
  const finalTotal = total + taxes

  // Format dates for display
  const formatDateDisplay = (dateString: string) => {
    const date = new Date(dateString)
    const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
    const months = ['jan', 'fév', 'mar', 'avr', 'mai', 'jun', 'jul', 'aoû', 'sep', 'oct', 'nov', 'déc']
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`
  }

  const handleContinueToCheckout = () => {
    const bookingData = {
      startDate: formatDateDisplay(tripStartDate),
      startTime: tripStartTime,
      endDate: formatDateDisplay(tripEndDate),
      endTime: tripEndTime,
      location: pickupLocation,
      returnLocation: isReturnSameAsPickup ? pickupLocation : returnLocation,
      zone,
      option,
      pickupDelivery,
      returnPickup,
      rentalDays,
      pricePerDay,
      baseTotal,
      chauffeurTotal,
      deliveryFee,
      pickupFee,
      subtotal: total,
      taxes,
      total: finalTotal,
    }
    
    const carDataToPass = {
      name: car.name,
      year: car.year,
      rating: car.rating,
      trips: car.trips || car.totalRatings || 0,
      image: car.image || car.images?.[0],
      location: car.location,
    }
    
    const bookingParam = encodeURIComponent(JSON.stringify(bookingData))
    const carParam = encodeURIComponent(JSON.stringify(carDataToPass))
    router.push(`/checkout/${carId}?booking=${bookingParam}&car=${carParam}`)
  }

  const displayedImages = car.images.slice(0, 3)
  const [isGalleryFrameOpen, setIsGalleryFrameOpen] = useState(false)
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 100) // Change header after scrolling 100px

      // Update active tab based on scroll position
      const sections = [
        { ref: overviewRef, id: "apercu", offset: 0 },
        { ref: featuresRef, id: "caracteristiques", offset: 100 },
        { ref: reviewsRef, id: "commentaires", offset: 100 },
        { ref: locationRef, id: "emplacement", offset: 100 },
      ]

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveTab(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Scroll to section function
  const scrollToSection = (sectionId: string) => {
    let ref: React.RefObject<HTMLDivElement> | null = null
    switch (sectionId) {
      case "apercu":
        ref = overviewRef
        break
      case "caracteristiques":
        ref = featuresRef
        break
      case "commentaires":
        ref = reviewsRef
        break
      case "emplacement":
        ref = locationRef
        break
    }

    if (ref?.current) {
      const offset = 80 // Header height offset
      const elementPosition = ref.current.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
      setActiveTab(sectionId)
    }
  }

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
      {/* Top Bar - Homepage Style (shown when not scrolled) */}
      {!isScrolled && (
        <div className="sticky top-0 z-30 bg-white border-b backdrop-blur-md bg-white/90">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-transparent to-purple-50/30 opacity-50" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 h-16 sm:h-20">
              {/* Logo - Homepage Style */}
              <Link 
                href="/" 
                className="group flex items-center gap-2 sm:gap-3 font-bold text-lg sm:text-xl lg:text-2xl text-gray-900 hover:text-blue-600 transition-colors duration-300"
              >
                <div className="relative p-2 sm:p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Car className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white" />
                </div>
                <span className="tracking-tight">DriveShare</span>
              </Link>
              
              <div className="flex-1" />
              
              {/* Combined Menu and User Icons with Dropdown - Homepage Style */}
              <div className="relative" ref={menuRef}>
                <Button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  variant="ghost" 
                  size="default" 
                  className="text-gray-700 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2 sm:gap-2.5 shadow-sm hover:shadow-lg backdrop-blur-sm"
                >
                  <Menu className="h-6 w-6 sm:h-7 sm:w-7" />
                  <UserCircle className="h-6 w-6 sm:h-7 sm:w-7" />
                </Button>
                
                {/* Dropdown Menu - Homepage Style */}
                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 sm:w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/50 py-2 z-50 overflow-hidden">
                    {/* Gradient accent at top */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600" />
                    
                    <div className="pt-1">
                      {isAuthenticated ? (
                        // Authenticated user menu
                        <>
                          <Link 
                            href="/trips" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Mes voyages
                          </Link>
                          <Link 
                            href="/profile" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Profil
                          </Link>
                          <Link 
                            href="/account" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Compte
                          </Link>
                          <Link 
                            href="/why-choose" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Pourquoi choisir
                          </Link>
                          <Link 
                            href="/contact" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Support client
                          </Link>
                          <Link 
                            href="/legal" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Légal
                          </Link>
                          <hr className="my-2 border-gray-200" />
                          <button 
                            className="block w-full text-left px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 transition-all duration-200"
                            onClick={() => {
                              setIsMenuOpen(false)
                              setIsAuthenticated(false)
                              // Add logout logic here
                            }}
                          >
                            Se déconnecter
                          </button>
                        </>
                      ) : (
                        // Non-authenticated user menu
                        <>
                          <Link 
                            href="/login" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Connexion
                          </Link>
                          <Link 
                            href="/signup" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            S'inscrire
                          </Link>
                          <Link 
                            href="/why-choose" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Pourquoi choisir
                          </Link>
                          <Link 
                            href="/contact" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Support client
                          </Link>
                          <Link 
                            href="/legal" 
                            className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-all duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Légal
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scrolled Header - With tabs, pricing, and continue button */}
      {isScrolled && (
        <div className="fixed top-0 left-0 right-0 z-30 bg-white border-b shadow-sm backdrop-blur-md bg-white/90">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-transparent to-purple-50/30 opacity-50" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center gap-3 sm:gap-4 h-16">
              {/* Logo - Homepage Style */}
              <Link 
                href="/" 
                className="group flex items-center gap-2 font-bold text-base sm:text-lg text-gray-900 hover:text-blue-600 transition-colors duration-300 flex-shrink-0"
              >
                <div className="relative p-1.5 sm:p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg sm:rounded-xl shadow-md">
                  <Car className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="tracking-tight hidden sm:inline">DriveShare</span>
              </Link>
              
              {/* Navigation Tabs */}
              <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-1 overflow-x-auto">
                <button
                  onClick={() => scrollToSection("apercu")}
                  className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors pb-1 border-b-2 whitespace-nowrap ${
                    activeTab === "apercu"
                      ? "text-purple-600 border-purple-600"
                      : "text-gray-600 border-transparent hover:text-gray-900"
                  }`}
                >
                  Aperçu
                </button>
                <button
                  onClick={() => scrollToSection("caracteristiques")}
                  className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors pb-1 border-b-2 whitespace-nowrap ${
                    activeTab === "caracteristiques"
                      ? "text-purple-600 border-purple-600"
                      : "text-gray-600 border-transparent hover:text-gray-900"
                  }`}
                >
                  Caractéristiques
                </button>
                <button
                  onClick={() => scrollToSection("commentaires")}
                  className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors pb-1 border-b-2 whitespace-nowrap ${
                    activeTab === "commentaires"
                      ? "text-purple-600 border-purple-600"
                      : "text-gray-600 border-transparent hover:text-gray-900"
                  }`}
                >
                  Commentaires
                </button>
                <button
                  onClick={() => scrollToSection("emplacement")}
                  className={`text-xs sm:text-sm font-medium uppercase tracking-wide transition-colors pb-1 border-b-2 whitespace-nowrap ${
                    activeTab === "emplacement"
                      ? "text-purple-600 border-purple-600"
                      : "text-gray-600 border-transparent hover:text-gray-900"
                  }`}
                >
                  Emplacement
                </button>
              </div>
              
              {/* Pricing Information - Hidden on mobile, shown on larger screens */}
              <div className="hidden lg:flex flex-col items-end mr-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm line-through text-gray-400">
                    {car.originalPrice.toLocaleString()} FCFA
                  </span>
                  <span className="text-base font-bold text-gray-900 underline">
                    {car.currentPrice.toLocaleString()} FCFA total
                  </span>
                </div>
                <p className="text-xs text-gray-600">Avant taxes</p>
              </div>
              
              {/* Continue Button */}
              <Button 
                onClick={handleContinueToCheckout}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-4 sm:px-6 text-sm sm:text-base whitespace-nowrap flex-shrink-0"
              >
                Continuer
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed header when scrolled */}
      {isScrolled && <div className="h-16" />}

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
            {/* Car Title & Basic Info - Overview Section */}
            <div ref={overviewRef}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                {car.name} {car.year}
              </h1>
              
              {/* Flotte and Vehicle Type Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6">
                {car.flotte && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-100 text-purple-700">
                    {car.flotte}
                  </span>
                )}
                {car.vehicleType && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-700">
                    {car.vehicleType}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm sm:text-base font-semibold text-gray-900">{car.rating}</span>
                </div>
                <span className="text-xs sm:text-sm text-gray-600">({car.trips} location{car.trips > 1 ? 's' : ''})</span>
              </div>

              {/* Key Features */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-gray-700">
                <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-100 rounded-lg px-3 py-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>{car.passengers} places</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-100 rounded-lg px-3 py-2">
                  <Fuel className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="truncate">{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-100 rounded-lg px-3 py-2">
                  <Gauge className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>{car.mpg} MPG</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-100 rounded-lg px-3 py-2">
                  <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="truncate">{car.transmission}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Vehicle features - Features Section */}
            <div ref={featuresRef}>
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
                Ajoutez des extras optionnels à votre location lors du paiement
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

            <Separator />

            {/* Ratings and Reviews Section */}
            <div ref={reviewsRef}>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                    Évaluations et commentaires
                  </h2>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-6 w-6 sm:h-7 sm:w-7 fill-purple-600 text-purple-600" />
                      <span className="text-2xl sm:text-3xl font-bold text-gray-900">{car.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">
                      ({car.totalRatings || car.reviews?.length || 0} évaluation{car.totalRatings || car.reviews?.length ? 's' : ''})
                    </span>
                  </div>
                </div>
              </div>

              {/* Ratings by Topic Chart */}
              {car.ratingByTopic && (
                <div className="mb-6 sm:mb-8">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">
                    Évaluations par sujet
                  </h3>
                  <div className="space-y-4 sm:space-y-5">
                    {Object.entries(car.ratingByTopic).map(([topic, rating]: [string, any]) => {
                      const topicLabels: Record<string, string> = {
                        cleanliness: "Propreté",
                        maintenance: "Entretien",
                        communication: "Communication",
                        convenience: "Commodité",
                        accuracy: "Précision",
                      }
                      const percentage = (rating / 5) * 100
                      return (
                        <div key={topic} className="flex items-center gap-4">
                          <span className="text-sm sm:text-base font-medium text-gray-700 capitalize flex-shrink-0 min-w-[120px] sm:min-w-[140px]">
                            {topicLabels[topic] || topic}
                          </span>
                          <div className="flex-1 relative h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-purple-600 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm sm:text-base font-semibold text-gray-900 flex-shrink-0 min-w-[40px] text-right">
                            {rating}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 mt-4 sm:mt-5">
                    Basé sur {car.totalRatings || car.reviews?.length || 0} évaluation{car.totalRatings || car.reviews?.length ? 's' : ''} de client{car.totalRatings || car.reviews?.length ? 's' : ''}
                  </p>
                </div>
              )}

              {/* Commentaires Title */}
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5 mt-6 sm:mt-8">
                Commentaires
              </h3>
              
              <div className="space-y-6">
                {car.reviews?.map((review: any, index: number) => (
                  <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{review.name}</h4>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Rules of the Road Section */}
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
                Règles de conduite
              </h2>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Règles générales</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Respecter toutes les lois et réglementations routières en vigueur en Côte d'Ivoire</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Conduire prudemment et respecter les limites de vitesse</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Respecter les panneaux de signalisation et les règles de priorité</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Ne pas conduire sous l'influence de l'alcool ou de drogues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>Port de la ceinture de sécurité obligatoire pour tous les occupants</span>
                    </li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Interdictions</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Interdiction de fumer dans le véhicule</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Interdiction de transporter des animaux sans autorisation préalable</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Interdiction de faire du remorquage sans autorisation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>Interdiction d'utiliser le véhicule pour des activités illégales</span>
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Responsabilités</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span>Le locataire est responsable de toutes les contraventions et amendes reçues pendant la période de location</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span>Signaler immédiatement tout accident ou dommage au véhicule</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span>Maintenir le véhicule propre et en bon état pendant toute la durée de la location</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator />

            {/* Google Maps for Pickup Location */}
            <div ref={locationRef}>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
                Lieu de prise en charge
              </h2>
              <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-100" style={{ height: '400px' }}>
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}&q=${encodeURIComponent(car.location)}`}
                />
              </div>
              <p className="text-sm text-gray-600 mt-3">
                L'emplacement exact sera confirmé après la réservation
              </p>
            </div>
          </div>

          {/* Right Column - Booking Summary (Sticky on desktop) */}
          <div className="lg:sticky lg:top-16 h-fit">
            <div className="border rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm bg-white space-y-4 sm:space-y-6">
              {/* Price Display */}
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xl sm:text-2xl line-through text-gray-400">
                    {car.originalPrice.toLocaleString()} FCFA
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {car.currentPrice.toLocaleString()} FCFA total
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-1">Avant taxes</p>
              </div>

              <Separator />

              {/* Your trip */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Votre location</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Début de la location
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
                      Fin de la location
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
                      Zone
                    </label>
                    <Select value={zone} onValueChange={setZone}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="abidjan">Abidjan</SelectItem>
                        <SelectItem value="interieur">Intérieur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Option
                    </label>
                    <Select value={option} onValueChange={setOption}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="avec-chauffeur">Avec chauffeur</SelectItem>
                        <SelectItem value="sans-chauffeur">Sans Chauffeur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5 sm:mb-2 block">
                      Lieu de prise
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 border rounded-lg">
                      <MapPin className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <input
                        type="text"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="flex-1 text-xs sm:text-sm text-gray-900 bg-transparent border-0 focus:outline-none"
                        placeholder="Entrez l'adresse"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 ml-auto flex-shrink-0"
                      >
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Switch
                        checked={pickupDelivery}
                        onCheckedChange={setPickupDelivery}
                        id="pickup-delivery"
                      />
                      <label htmlFor="pickup-delivery" className="text-xs text-gray-600 cursor-pointer">
                        Livraison (5,000 FCFA)
                      </label>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block">
                        Lieu de retour
                      </label>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={isReturnSameAsPickup}
                          onCheckedChange={(checked) => {
                            setIsReturnSameAsPickup(checked)
                            if (checked) {
                              setReturnLocation(pickupLocation)
                            }
                          }}
                          id="same-return"
                        />
                        <label htmlFor="same-return" className="text-xs text-gray-600 cursor-pointer">
                          Même que lieu de prise
                        </label>
                      </div>
                    </div>
                    {!isReturnSameAsPickup && (
                      <div className="flex items-center gap-2 px-3 py-2 border rounded-lg mb-2">
                        <MapPin className="h-4 w-4 text-gray-500 flex-shrink-0" />
                        <input
                          type="text"
                          value={returnLocation}
                          onChange={(e) => setReturnLocation(e.target.value)}
                          className="flex-1 text-xs sm:text-sm text-gray-900 bg-transparent border-0 focus:outline-none"
                          placeholder="Entrez l'adresse"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 ml-auto flex-shrink-0"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={returnPickup}
                        onCheckedChange={setReturnPickup}
                        id="return-pickup"
                      />
                      <label htmlFor="return-pickup" className="text-xs text-gray-600 cursor-pointer">
                        Récupération (5,000 FCFA)
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Booking Summary */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Résumé de la location</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {rentalDays} jour{rentalDays > 1 ? 's' : ''} de location
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {pricePerDay.toLocaleString()} FCFA/jour
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total location</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {baseTotal.toLocaleString()} FCFA
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Chauffeur ({zone === "abidjan" ? "10,000" : "15,000"} FCFA/jour)
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {chauffeurTotal.toLocaleString()} FCFA
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Lieu de prise {pickupDelivery ? "(livraison)" : "(Agence)"}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {pickupDelivery ? "5,000" : "0"} FCFA
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Lieu de retour {returnPickup ? "(récupération)" : "(Agence)"}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {returnPickup ? "5,000" : "0"} FCFA
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-gray-900">Total</span>
                    <span className="text-base font-bold text-gray-900">
                      {total.toLocaleString()} FCFA
                    </span>
                  </div>
                  {savings > 0 && (
                    <div className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                      <span className="text-sm text-green-700 dark:text-green-300 font-medium">Économies</span>
                      <span className="text-sm font-bold text-green-700 dark:text-green-300">
                        {savings.toLocaleString()} FCFA
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Continue Button */}
              <Button 
                onClick={handleContinueToCheckout}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base font-semibold py-4 sm:py-6 rounded-lg sm:rounded-xl"
              >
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

      {/* Footer */}
      <Footer />
    </div>
  )
}

