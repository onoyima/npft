"use client"

import { Users, GraduationCap, Truck, Building } from "lucide-react"

const stats = [
  {
    icon: GraduationCap,
    value: "50,000+",
    label: "Officers Trained",
  },
  {
    icon: Truck,
    value: "2,500+",
    label: "Vehicles Supplied",
  },
  {
    icon: Building,
    value: "150+",
    label: "Facilities Built",
  },
  {
    icon: Users,
    value: "36",
    label: "States Covered",
  },
]

export function StatisticsSection() {
  return (
    <section className="py-16 bg-[#c9a227]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <p className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</p>
              <p className="text-white/90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
