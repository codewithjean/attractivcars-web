"use client"

import { use } from "react"
import { Checkout } from "@/components/checkout"

interface PageProps {
  params: Promise<{ id: string }>
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}

export default function CheckoutPage(props: PageProps) {
  const params = use(props.params)
  const searchParams = use(props.searchParams || Promise.resolve({}))
  
  // Parse booking data from URL search params if provided
  const bookingData = searchParams.booking ? JSON.parse(decodeURIComponent(searchParams.booking as string)) : undefined
  const carData = searchParams.car ? JSON.parse(decodeURIComponent(searchParams.car as string)) : undefined
  
  return <Checkout carId={params.id} carData={carData} bookingData={bookingData} />
}

