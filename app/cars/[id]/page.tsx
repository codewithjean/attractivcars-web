"use client"

import { use } from "react"
import { CarDetails } from "@/components/car-details"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function CarDetailsPage(props: PageProps) {
  const params = use(props.params)
  return <CarDetails carId={params.id} />
}
