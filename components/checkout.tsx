"use client"

import { useState } from "react"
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
} from "lucide-react"
import { Header } from "@/components/header"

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
  const [agreePayTotal, setAgreePayTotal] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [agreeCancellation, setAgreeCancellation] = useState(false)
  const [agreePrivacy, setAgreePrivacy] = useState(false)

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

  const canProceed = agreeNotifications && agreePayTotal && agreeTerms && agreeCancellation && agreePrivacy

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        <div className="mb-6">
          <Link href={`/cars/${carId}`}>
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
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

                {/* First Name */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Prénom</label>
                  <Input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Prénom du permis de conduire"
                    className="w-full"
                  />
                </div>

                {/* Last Name */}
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

                {/* Age */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Âge</label>
                  <Select value={age} onValueChange={setAge}>
                    <SelectTrigger className="w-full sm:w-[180px]">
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

            {/* Payment Method */}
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
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">Mobile Money</div>
                  </div>
                </label>
              </div>
            </div>

            <Separator />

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
                  id="payTotal"
                  checked={agreePayTotal}
                  onCheckedChange={setAgreePayTotal}
                />
                <label htmlFor="payTotal" className="text-sm text-gray-700 cursor-pointer flex-1">
                  J'accepte de payer le montant total affiché
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="terms"
                  checked={agreeTerms}
                  onCheckedChange={setAgreeTerms}
                />
                <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer flex-1">
                  J'accepte les <Link href="#" className="text-purple-600 hover:underline">conditions d'utilisation</Link>
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="cancellation"
                  checked={agreeCancellation}
                  onCheckedChange={setAgreeCancellation}
                />
                <label htmlFor="cancellation" className="text-sm text-gray-700 cursor-pointer flex-1">
                  J'accepte la <Link href="#" className="text-purple-600 hover:underline">politique d'annulation</Link>
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="privacy"
                  checked={agreePrivacy}
                  onCheckedChange={setAgreePrivacy}
                />
                <label htmlFor="privacy" className="text-sm text-gray-700 cursor-pointer flex-1">
                  Je reconnais la <Link href="#" className="text-purple-600 hover:underline">politique de confidentialité</Link>
                </label>
              </div>
            </div>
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

              {/* Book Button */}
              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-6 rounded-lg text-base"
                disabled={!canProceed}
              >
                Réserver maintenant
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

