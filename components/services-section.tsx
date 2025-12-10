import { GraduationCap, Truck, Building, Users } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: GraduationCap,
    title: "Training & Development",
    description:
      "Comprehensive training programs for police personnel including specialized courses in modern policing techniques.",
    link: "/services#training",
  },
  {
    icon: Truck,
    title: "Equipment & Logistics",
    description:
      "Provision of modern equipment, vehicles, and communication systems to enhance operational efficiency.",
    link: "/services#equipment",
  },
  {
    icon: Building,
    title: "Infrastructure Development",
    description: "Construction and renovation of police stations, barracks, and training facilities across Nigeria.",
    link: "/services#infrastructure",
  },
  {
    icon: Users,
    title: "Welfare & Support",
    description: "Programs aimed at improving the welfare and well-being of police officers and their families.",
    link: "/services#welfare",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-[#1a5632]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#c9a227] font-semibold mb-2">WHAT WE DO</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-green-100 max-w-2xl mx-auto">
            We are committed to providing comprehensive support to the Nigeria Police Force through various initiatives
            and programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.link}
              className="bg-white rounded-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 bg-[#1a5632] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#c9a227] transition-colors">
                <service.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1a5632] mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
