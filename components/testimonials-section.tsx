"use client"

import { useState } from "react"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote:
      "The training I received through NPTF programs has transformed my approach to policing. I now have the skills and confidence to serve my community better.",
    name: "Inspector Adewale Johnson",
    position: "Lagos State Command",
    image: "/nigerian-police-inspector-portrait.jpg",
  },
  {
    quote:
      "The new equipment and vehicles provided by NPTF have significantly improved our response time and operational effectiveness in combating crime.",
    name: "ASP Fatima Ibrahim",
    position: "Kano State Command",
    image: "/nigerian-female-police-officer-portrait.jpg",
  },
  {
    quote:
      "NPTF's investment in our training facilities has created a conducive environment for learning and professional development.",
    name: "DSP Emmanuel Okonkwo",
    position: "Police Training College",
    image: "/nigerian-police-dsp-portrait.jpg",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#c9a227] font-semibold mb-2">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632]">What Our Officers Say</h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg">
            <Quote className="h-12 w-12 text-[#c9a227] mb-6" />
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed italic">
              "{testimonials[current].quote}"
            </p>
            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].image || "/placeholder.svg"}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-[#1a5632]">{testimonials[current].name}</p>
                <p className="text-gray-600">{testimonials[current].position}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="bg-[#1a5632] hover:bg-[#143d26] text-white p-3 rounded-full transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="bg-[#1a5632] hover:bg-[#143d26] text-white p-3 rounded-full transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
