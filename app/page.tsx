import { Header } from "@/components/header"
import { HeroSearch } from "@/components/hero-search"
import { CarListings } from "@/components/car-listings"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSearch />
        <CarListings />
        <Features />
      </main>
      <Footer />
    </div>
  )
}
