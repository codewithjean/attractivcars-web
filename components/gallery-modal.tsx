"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X, Heart, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GalleryModalProps {
  images: string[]
  isOpen: boolean
  onClose: () => void
  initialIndex?: number
}

export function GalleryModal({
  images,
  isOpen,
  onClose,
  initialIndex = 0,
}: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [preloadedImages, setPreloadedImages] = useState<Set<number>>(new Set())
  const [isFavorite, setIsFavorite] = useState(false)

  // Update current index when initialIndex or isOpen changes
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex)
    }
  }, [initialIndex, isOpen])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  // Navigation functions - defined early to be used in effects
  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
  }, [images.length])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))
  }, [images.length])

  const goToImage = useCallback((index: number) => {
    setCurrentIndex(index)
  }, [])

  // Preload adjacent images
  useEffect(() => {
    if (!isOpen || images.length === 0 || typeof window === 'undefined') return

    const indicesToPreload = [
      currentIndex > 0 ? currentIndex - 1 : images.length - 1,
      currentIndex,
      currentIndex < images.length - 1 ? currentIndex + 1 : 0,
    ]

    const preloadPromises = indicesToPreload.map((index) => {
      return new Promise<void>((resolve) => {
        const img = document.createElement('img')
        img.onload = () => {
          setPreloadedImages((prev) => new Set([...prev, index]))
          resolve()
        }
        img.onerror = () => resolve()
        img.src = images[index]
      })
    })

    Promise.all(preloadPromises)
  }, [currentIndex, images, isOpen])

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goToPrevious()
      } else if (e.key === "ArrowRight") {
        goToNext()
      } else if (e.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, goToPrevious, goToNext, onClose])

  // Touch/swipe handling for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      goToNext()
    }
    if (isRightSwipe) {
      goToPrevious()
    }
  }

  if (!isOpen || images.length === 0) return null

  const currentImage = images[currentIndex]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dialog Container - Centered - Mobile First */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 pointer-events-none"
            onClick={onClose}
          >
            {/* White Dialog Box */}
            <div
              className="relative w-full h-full max-w-7xl max-h-[98vh] sm:max-h-[95vh] bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Counter and Icons - Mobile First */}
              <div className="relative flex items-center justify-between px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-b border-gray-200 bg-white">
                {/* Left spacer */}
                <div className="w-20 sm:w-24" />

                {/* Center - Image Counter */}
                <div className="absolute left-1/2 -translate-x-1/2">
                  <div className="rounded-full bg-gray-100 px-3 py-1 sm:px-4 sm:py-1.5">
                    <span className="text-gray-700 text-xs sm:text-sm font-medium">
                      {currentIndex + 1} / {images.length}
                    </span>
                  </div>
                </div>

                {/* Right - Icons: Watch, Download, Close */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-gray-100 text-gray-600 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 transition-all"
                    onClick={() => setIsFavorite(!isFavorite)}
                    aria-label="Add to favorites"
                  >
                    <Heart
                      className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-gray-100 text-gray-600 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 transition-all"
                    onClick={() => {
                      // Download/share functionality can be implemented here
                      if (navigator.share) {
                        navigator.share({
                          title: `Image ${currentIndex + 1} of ${images.length}`,
                          url: images[currentIndex],
                        }).catch(() => {})
                      }
                    }}
                    aria-label="Share"
                  >
                    <Share2 className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-gray-100 text-gray-600 h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 transition-all"
                    onClick={onClose}
                    aria-label="Close gallery"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Main Image Container */}
              <div
                className="relative flex-1 flex items-start sm:items-center justify-center bg-gray-50 min-h-0 w-full overflow-y-auto"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                {/* Left Navigation Arrow */}
                {images.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 sm:left-4 md:left-6 top-1/2 sm:top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/90 hover:bg-white shadow-lg border border-gray-200 text-gray-700 h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 transition-all"
                    onClick={(e) => {
                      e.stopPropagation()
                      goToPrevious()
                    }}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
                  </Button>
                )}

                {/* Image Container with Touch Support - With Side Margins - Top aligned on mobile */}
                <div className="relative w-full h-full flex items-start sm:items-center justify-center px-3 sm:px-4 md:px-6 py-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIndex}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="relative w-full h-full flex items-start sm:items-center justify-center"
                    >
                      <Image
                        src={currentImage}
                        alt={`Gallery image ${currentIndex + 1} of ${images.length}`}
                        fill
                        className="object-contain"
                        priority={preloadedImages.has(currentIndex)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 1400px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Navigation Arrow */}
                {images.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 sm:right-4 md:right-6 top-1/2 sm:top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/90 hover:bg-white shadow-lg border border-gray-200 text-gray-700 h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 transition-all"
                    onClick={(e) => {
                      e.stopPropagation()
                      goToNext()
                    }}
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
                  </Button>
                )}
              </div>

              {/* Bottom Thumbnail Strip - Reduced Size */}
              {images.length > 1 && images.length <= 10 && (
                <div className="border-t border-gray-200 bg-white px-3 sm:px-4 py-2">
                  <div className="flex justify-center gap-1.5 overflow-x-auto max-w-full scrollbar-hide">
                    <div className="flex gap-1.5">
                      {images.map((image, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation()
                            goToImage(index)
                          }}
                          className={`relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded overflow-hidden border-2 transition-all duration-200 ${
                            index === currentIndex
                              ? "border-gray-900 scale-105 shadow-md"
                              : "border-gray-200 opacity-60 hover:opacity-100 hover:scale-105 hover:border-gray-400"
                          }`}
                          aria-label={`View image ${index + 1}`}
                        >
                          <Image
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 48px, 56px"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
