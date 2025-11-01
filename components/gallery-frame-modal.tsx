"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, Heart, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GalleryModal } from "@/components/gallery-modal"

interface GalleryFrameModalProps {
  images: string[]
  isOpen: boolean
  onClose: () => void
  carName?: string
  carYear?: number
  carRating?: number
}

export function GalleryFrameModal({
  images,
  isOpen,
  onClose,
  carName = "",
  carYear,
  carRating,
}: GalleryFrameModalProps) {
  const [galleryModalOpen, setGalleryModalOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const openGallery = (index: number) => {
    setGalleryIndex(index)
    setGalleryModalOpen(true)
  }

  // Group images into pattern: 1 main + 2 thumbnails
  const groupedImages: Array<{
    main?: string
    thumbnails: string[]
  }> = []
  
  for (let i = 0; i < images.length; i += 3) {
    const group: { main?: string; thumbnails: string[] } = {
      thumbnails: []
    }
    
    if (i < images.length) {
      group.main = images[i]
    }
    if (i + 1 < images.length) {
      group.thumbnails.push(images[i + 1])
    }
    if (i + 2 < images.length) {
      group.thumbnails.push(images[i + 2])
    }
    
    groupedImages.push(group)
  }

  if (!isOpen || images.length === 0) return null

  return (
    <>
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

            {/* Frame Dialog Container - Mobile First */}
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
                className="relative w-full h-full max-w-6xl max-h-[98vh] sm:max-h-[95vh] bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header with Car Info and Icons */}
                <div className="relative flex items-center justify-between px-3 sm:px-4 md:px-6 py-3 sm:py-4 border-b border-gray-200 bg-white flex-shrink-0">
                  {/* Left spacer */}
                  <div className="w-20 sm:w-24" />
                  
                  {/* Center - Car Make, Model, Year and Stars */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {carName && (
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-sm sm:text-base font-semibold text-gray-900">
                          {carName} {carYear || ""}
                        </span>
                        {carRating !== undefined && (
                          <>
                            <span className="text-gray-400">•</span>
                            <div className="flex items-center gap-0.5">
                              <span className="text-sm sm:text-base font-semibold text-purple-600">
                                {carRating}
                              </span>
                              <span className="text-purple-600">⭐</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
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
                            title: `${carName} ${carYear || ""}`,
                            text: `Check out this ${carName} ${carYear || ""}`,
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

                {/* Scrollable Image Grid */}
                <div className="flex-1 overflow-y-auto bg-gray-50">
                  <div className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
                    {groupedImages.map((group, groupIndex) => {
                      const baseIndex = groupIndex * 3
                      
                      return (
                        <div key={groupIndex} className="space-y-3 sm:space-y-4">
                          {/* Main Image */}
                          {group.main && (
                            <div
                              className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-gray-200 cursor-pointer hover:opacity-90 transition-opacity group"
                              onClick={() => openGallery(baseIndex)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault()
                                  openGallery(baseIndex)
                                }
                              }}
                              aria-label={`View image ${baseIndex + 1}`}
                            >
                              <Image
                                src={group.main}
                                alt={`Gallery image ${baseIndex + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}

                          {/* Two Thumbnails Side by Side */}
                          {group.thumbnails.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                              {group.thumbnails.map((thumbnail, thumbIndex) => {
                                const imageIndex = baseIndex + 1 + thumbIndex
                                return (
                                  <div
                                    key={thumbIndex}
                                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
                                    onClick={() => openGallery(imageIndex)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        openGallery(imageIndex)
                                      }
                                    }}
                                    aria-label={`View image ${imageIndex + 1}`}
                                  >
                                    <Image
                                      src={thumbnail}
                                      alt={`Gallery image ${imageIndex + 1}`}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                )
                              })}
                              {/* Fill empty slot if only one thumbnail */}
                              {group.thumbnails.length === 1 && (
                                <div className="relative w-full aspect-[16/10] rounded-xl bg-gray-100" />
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Gallery Modal - Opens when clicking any image */}
      <GalleryModal
        images={images}
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        initialIndex={galleryIndex}
      />
    </>
  )
}

