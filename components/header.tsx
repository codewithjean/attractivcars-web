"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, Menu, User, Sparkles, Handshake, UserCircle } from "lucide-react"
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
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm">
      {/* Subtle gradient overlay matching car cards */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-transparent to-purple-50/30 dark:from-blue-900/10 dark:via-transparent dark:to-purple-900/10 opacity-50" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo Section - Modern styling */}
        <Link 
          href="/" 
          className="group flex items-center gap-2 sm:gap-3 font-bold text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
        >
          <div className="relative p-2 sm:p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
            <Car className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white" />
          </div>
          <span className="tracking-tight">DriveShare</span>
        </Link>
        
        {/* Right Section - Buttons and Icons */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
          {/* En vente button with modern styling */}
          <Button 
            variant="outline" 
            size="sm" 
            className="border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white hover:border-transparent transition-all duration-300 rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium shadow-sm hover:shadow-lg backdrop-blur-sm"
          >
            <Handshake className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
            <span className="hidden sm:inline">En vente</span>
            <span className="sm:hidden">Vente</span>
          </Button>
          
          {/* Combined Menu and User Icons with Dropdown */}
          <div className="relative" ref={menuRef}>
            <Button 
              onClick={toggleMenu}
              variant="ghost" 
              size="sm" 
              className="text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 rounded-xl sm:rounded-2xl p-2 sm:p-2.5 flex items-center gap-1.5 sm:gap-2 shadow-sm hover:shadow-lg backdrop-blur-sm"
            >
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
              <UserCircle className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
            
            {/* Dropdown Menu - Modern styling */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 sm:w-56 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-800/50 py-2 z-50 overflow-hidden">
                {/* Gradient accent at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600" />
                
                <div className="pt-1">
                  <Link 
                    href="/trips" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Mes voyages
                  </Link>
                  <Link 
                    href="/profile" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profil
                  </Link>
                  <Link 
                    href="/account" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Compte
                  </Link>
                  <Link 
                    href="/why-choose" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Pourquoi choisir
                  </Link>
                  <Link 
                    href="/contact" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Support client
                  </Link>
                  <Link 
                    href="/legal" 
                    className="block px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Légal
                  </Link>
                  <hr className="my-2 border-gray-200 dark:border-gray-800" />
                  <button 
                    className="block w-full text-left px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20 transition-all duration-200"
                    onClick={() => {
                      setIsMenuOpen(false)
                      // Add logout logic here
                    }}
                  >
                    Se déconnecter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
