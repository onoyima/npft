"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "Building a Modern Police Force",
    subtitle: "Nigeria Police Trust Fund",
    description:
      "Empowering the Nigeria Police Force with world-class training, equipment, and infrastructure for a safer nation.",
    image: "/nigerian-police-officers-training-with-modern-equi.jpg",
  },
  {
    title: "Training & Development",
    subtitle: "Investing in Excellence",
    description:
      "Providing comprehensive training programs to enhance the skills and capabilities of police personnel across Nigeria.",
    image: "/police-academy-training-session-in-nigeria.jpg",
  },
  {
    title: "Modern Equipment & Technology",
    subtitle: "Equipping for Success",
    description:
      "Supplying state-of-the-art equipment and technology to ensure effective law enforcement and public safety.",
    image: "/modern-police-vehicles-and-equipment-nigeria.jpg",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a5632]/90 to-[#1a5632]/60" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-white">
              <p className="text-lg md:text-xl mb-2 opacity-90">{slide.subtitle}</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-balance">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">{slide.description}</p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-[#c9a227] hover:bg-[#b08f1f] text-white border-0">
                  Learn More
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#1a5632] bg-transparent"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-[#c9a227]" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
