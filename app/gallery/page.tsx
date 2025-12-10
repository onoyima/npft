"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  {
    src: "/gallery-vehicle-commissioning-1.jpg",
    title: "Vehicle Commissioning Ceremony",
    category: "Events",
  },
  {
    src: "/gallery-training-workshop-1.jpg",
    title: "Training Workshop Session",
    category: "Training",
  },
  {
    src: "/gallery-executive-meeting-1.jpg",
    title: "Executive Board Meeting",
    category: "Governance",
  },
  {
    src: "/gallery-equipment-handover-1.jpg",
    title: "Equipment Handover",
    category: "Equipment",
  },
  {
    src: "/gallery-barracks-commissioning-1.jpg",
    title: "New Barracks Commissioning",
    category: "Infrastructure",
  },
  {
    src: "/gallery-graduation-ceremony-1.jpg",
    title: "Training Graduation Ceremony",
    category: "Training",
  },
  {
    src: "/gallery-community-outreach-1.jpg",
    title: "Community Outreach Program",
    category: "Events",
  },
  {
    src: "/gallery-patrol-vehicles-1.jpg",
    title: "Patrol Vehicles Fleet",
    category: "Equipment",
  },
  {
    src: "/gallery-official-visit-1.jpg",
    title: "Official State Visit",
    category: "Governance",
  },
  {
    src: "/gallery-infrastructure-project-1.jpg",
    title: "Infrastructure Development",
    category: "Infrastructure",
  },
  {
    src: "/gallery-awards-ceremony-1.jpg",
    title: "Awards Ceremony",
    category: "Events",
  },
  {
    src: "/gallery-tactical-training-1.jpg",
    title: "Tactical Training Exercise",
    category: "Training",
  },
]

const categories = ["All", "Events", "Training", "Equipment", "Infrastructure", "Governance"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const openLightbox = (index: number) => {
    setCurrentImage(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % filteredImages.length)
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="Photo Gallery" breadcrumb="Gallery" />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-12 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-[#1a5632] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-[#1a5632] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredImages.map((image, index) => (
                <div
                  key={index}
                  className="relative group cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#1a5632]/0 group-hover:bg-[#1a5632]/70 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center text-white p-4">
                      <p className="font-bold">{image.title}</p>
                      <p className="text-sm text-green-200">{image.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-[#c9a227] transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 text-white hover:text-[#c9a227] transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 text-white hover:text-[#c9a227] transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          <div className="max-w-4xl max-h-[80vh] px-12">
            <img
              src={filteredImages[currentImage]?.src || "/placeholder.svg"}
              alt={filteredImages[currentImage]?.title}
              className="max-w-full max-h-[70vh] object-contain"
            />
            <p className="text-white text-center mt-4 text-lg">{filteredImages[currentImage]?.title}</p>
          </div>
        </div>
      )}
    </div>
  )
}
