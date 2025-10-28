"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, Menu, User, Sparkles, ChevronDown } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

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

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-14 sm:h-16 flex items-center justify-between">
        {/* Logo Section - Original DriveShare logo */}
        <Link href="/" className="flex items-center gap-1 sm:gap-2 font-bold text-lg sm:text-xl">
          <Car className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          <span>DriveShare</span>
        </Link>
        
        {/* Right Section - Buttons and Icons */}
        <div className="flex items-center gap-1 sm:gap-2 lg:gap-4">
          {/* Why choose DriveShare button */}
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm hidden sm:flex"
          >
            <span className="hidden lg:inline">Pourquoi choisir DriveShare</span>
            <span className="lg:hidden">Pourquoi</span>
          </Button>
          
          {/* Ask DriveShare button with sparkles icon */}
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm"
          >
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Demander à DriveShare</span>
            <span className="sm:hidden">Ask</span>
          </Button>
          
          {/* Combined Menu and User Icons with Dropdown */}
          <div className="relative" ref={menuRef}>
            <Button 
              onClick={toggleMenu}
              variant="outline" 
              size="sm" 
              className="border-gray-300 text-gray-700 hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-md px-3 py-2 flex items-center gap-2"
            >
              <Menu className="h-4 w-4" />
              <User className="h-4 w-4" />
              <ChevronDown className="h-3 w-3" />
            </Button>
            
            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                <Link 
                  href="/trips" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mes voyages
                </Link>
                <Link 
                  href="/profile" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profil
                </Link>
                <Link 
                  href="/account" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Compte
                </Link>
                <Link 
                  href="/why-choose" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Pourquoi choisir
                </Link>
                <Link 
                  href="/contact" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Support client
                </Link>
                <Link 
                  href="/legal" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Légal
                </Link>
                <hr className="my-1" />
                <button 
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  onClick={() => {
                    setIsMenuOpen(false)
                    // Add logout logic here
                  }}
                >
                  Se déconnecter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
