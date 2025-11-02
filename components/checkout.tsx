"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Car,
  Star,
  Calendar,
  MapPin,
  Info,
  CreditCard,
  ArrowLeft,
  Smartphone,
  Menu,
  UserCircle,
} from "lucide-react"

interface CheckoutProps {
  carId: string
  carData?: any
  bookingData?: any
}

export function Checkout({ carId, carData, bookingData }: CheckoutProps) {
  const [country, setCountry] = useState("ci")
  const [mobileNumber, setMobileNumber] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [age, setAge] = useState("25")
  const [whenToPay, setWhenToPay] = useState("now")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [agreeNotifications, setAgreeNotifications] = useState(false)
  const [agreeAllTerms, setAgreeAllTerms] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Check authentication status
  useEffect(() => {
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

  // Default car data if not provided
  const car = carData || {
    name: "Honda Ridgeline",
    year: 2025,
    rating: 5.0,
    trips: 59,
    image: "/bmw-x5-suv.png",
    location: "Abidjan, Côte d'Ivoire",
  }

  // Default booking data if not provided
  const booking = bookingData || {
    startDate: "Sat, Nov 15",
    startTime: "10:00 AM",
    endDate: "Tue, Nov 18",
    endTime: "10:00 AM",
    location: "Abidjan, Côte d'Ivoire",
    subtotal: 312000,
    taxes: 46800,
    total: 358800,
    rentalDays: 3,
  }

  const canProceed = agreeNotifications && agreeAllTerms

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Header for Checkout */}
      <header className="sticky top-0 z-30 bg-white border-b backdrop-blur-md bg-white/90">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-transparent to-purple-50/30 opacity-50" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 h-16 sm:h-20">
            {/* Logo */}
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
            
            {/* Link to listings */}
            <Link href="/">
              <Button 
                variant="ghost" 
                size="default" 
                className="text-gray-700 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-medium shadow-sm hover:shadow-lg backdrop-blur-sm"
              >
                Retour aux annonces
              </Button>
            </Link>
            
            {/* Combined Menu and User Icons with Dropdown */}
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
              
              {/* Dropdown Menu */}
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
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="mb-6">
          <Link href={`/cars/${carId}`}>
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au véhicule
            </Button>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
          {/* Left Column - Form */}
          <div className="space-y-8">
            {/* Primary Driver Section */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Conducteur principal</h2>
              
              <div className="space-y-5">
                {/* Country and Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Pays</label>
                    <Select value={country} onValueChange={setCountry}>
                      <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ci">CI +225</SelectItem>
                        <SelectItem value="fr">FR +33</SelectItem>
                        <SelectItem value="us">US +1</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Numéro de téléphone</label>
                    <Input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Numéro de téléphone"
                      className="w-full"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  En fournissant un numéro de téléphone, vous consentez à recevoir des messages texte automatisés avec des mises à jour de voyage ou de compte.
                </p>

                {/* Nom and Prénoms - 2x2 layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Nom</label>
                    <Input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Nom du permis de conduire"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Prénoms</label>
                    <Input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Prénoms du permis de conduire"
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Age - Full width */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Âge</label>
                  <Select value={age} onValueChange={setAge}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 70 }, (_, i) => i + 18).map((ageVal) => (
                        <SelectItem key={ageVal} value={ageVal.toString()}>
                          {ageVal}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Information Alert */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800">
                  Après la réservation, vous devrez soumettre plus d'informations pour éviter l'annulation et les frais.
                </p>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                Vous pouvez ajouter des conducteurs supplémentaires à votre voyage gratuitement après la réservation.
              </p>
            </div>

            <Separator />

            {/* Choose When to Pay */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Choisir quand payer</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="whenToPay"
                    value="now"
                    checked={whenToPay === "now"}
                    onChange={(e) => setWhenToPay(e.target.value)}
                    className="w-4 h-4 text-purple-600"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">Payer maintenant</div>
                    <div className="text-sm text-gray-600">Payer le montant total maintenant</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="whenToPay"
                    value="later"
                    checked={whenToPay === "later"}
                    onChange={(e) => setWhenToPay(e.target.value)}
                    className="w-4 h-4 text-purple-600"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">Payer plus tard</div>
                    <div className="text-sm text-gray-600">Payer à la récupération du véhicule</div>
                  </div>
                </label>
              </div>
            </div>

            <Separator />

            {/* Payment Method - Only shown when "Payer maintenant" is selected */}
            {whenToPay === "now" && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Méthode de paiement</h2>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-purple-600"
                      />
                      <CreditCard className="h-5 w-5 text-gray-600" />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">Carte de crédit/débit</div>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="mobile"
                        checked={paymentMethod === "mobile"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-purple-600"
                      />
                      <Smartphone className="h-5 w-5 text-gray-600" />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">Mobile Money</div>
                      </div>
                    </label>
                  </div>
                </div>

                <Separator />
              </>
            )}

            {/* Agreement Checkboxes */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="notifications"
                  checked={agreeNotifications}
                  onCheckedChange={setAgreeNotifications}
                />
                <label htmlFor="notifications" className="text-sm text-gray-700 cursor-pointer flex-1">
                  J'accepte de recevoir des notifications concernant ma réservation
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="allTerms"
                  checked={agreeAllTerms}
                  onCheckedChange={setAgreeAllTerms}
                />
                <label htmlFor="allTerms" className="text-sm text-gray-700 cursor-pointer flex-1">
                  J'accepte de payer le montant total affiché, j'accepte les <Link href="#" className="text-purple-600 hover:underline">conditions d'utilisation</Link>, j'accepte la <Link href="#" className="text-purple-600 hover:underline">politique d'annulation</Link> et je reconnais la <Link href="#" className="text-purple-600 hover:underline">politique de confidentialité</Link>
                </label>
              </div>
            </div>

            {/* Book Button - Moved here */}
            <Button
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-6 rounded-lg text-base"
              disabled={!canProceed}
            >
              Réserver maintenant
            </Button>
          </div>

          {/* Right Column - Trip Summary */}
          <div className="lg:sticky lg:top-20 h-fit">
            <div className="border rounded-xl p-6 bg-white shadow-sm space-y-6">
              {/* Car Info */}
              <div className="flex gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={car.image}
                    alt={`${car.name} ${car.year}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">
                    {car.name} {car.year}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 fill-purple-600 text-purple-600" />
                    <span className="text-sm font-medium text-gray-900">{car.rating}</span>
                    <span className="text-sm text-gray-600">({car.trips} voyage{car.trips > 1 ? 's' : ''})</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Trip Dates */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span>{booking.startDate} à {booking.startTime}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span>{booking.endDate} à {booking.endTime}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span>{booking.location}</span>
                </div>
              </div>

              <Separator />

              {/* Cost Breakdown */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="text-gray-900 font-medium">{booking.subtotal.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes et frais</span>
                  <span className="text-gray-900 font-medium">{booking.taxes.toLocaleString()} FCFA</span>
                </div>
              </div>

              <Separator />

              {/* Total */}
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total du voyage</span>
                <span className="text-lg font-bold text-gray-900">{booking.total.toLocaleString()} FCFA</span>
              </div>

              {/* Promo Code */}
              <div className="pt-4">
                <Link href="#" className="text-sm text-purple-600 hover:underline font-medium">
                  Code promo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

