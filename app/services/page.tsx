import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { StatisticsSection } from "@/components/statistics-section"
import { GraduationCap, Truck, Building, Users, Shield, Radio, Car, Wrench } from "lucide-react"

const services = [
  {
    id: "training",
    icon: GraduationCap,
    title: "Training & Development",
    description: "We provide comprehensive training programs for police personnel at all levels.",
    details: [
      "Basic police training and refresher courses",
      "Specialized training in crime investigation",
      "Leadership and management development",
      "Human rights and community policing",
      "Counter-terrorism and intelligence training",
      "Forensic science and digital investigation",
    ],
    image: "/police-training-program-nigeria.jpg",
  },
  {
    id: "equipment",
    icon: Truck,
    title: "Equipment & Logistics",
    description: "Procurement and provision of modern equipment to enhance police operations.",
    details: [
      "Patrol vehicles and motorcycles",
      "Communication equipment and radios",
      "Personal protective equipment",
      "Firearms and ammunition",
      "Forensic equipment and tools",
      "IT infrastructure and software",
    ],
    image: "/police-equipment-supply-nigeria.jpg",
  },
  {
    id: "infrastructure",
    icon: Building,
    title: "Infrastructure Development",
    description: "Construction and renovation of police facilities across Nigeria.",
    details: [
      "Police stations and divisional headquarters",
      "Barracks and residential quarters",
      "Training academies and colleges",
      "Command and control centers",
      "Detention facilities",
      "Medical facilities for police personnel",
    ],
    image: "/police-station-construction-nigeria.jpg",
  },
  {
    id: "welfare",
    icon: Users,
    title: "Welfare & Support",
    description: "Programs aimed at improving the welfare of police officers and their families.",
    details: [
      "Health insurance and medical care",
      "Housing support programs",
      "Educational support for officers' children",
      "Retirement and pension support",
      "Counseling and mental health services",
      "Family support programs",
    ],
    image: "/police-welfare-program-nigeria.jpg",
  },
]

const additionalServices = [
  {
    icon: Shield,
    title: "Security Enhancement",
    description: "Strengthening security infrastructure and capabilities across all police formations.",
  },
  {
    icon: Radio,
    title: "Communication Systems",
    description: "Modernizing communication networks for faster response and better coordination.",
  },
  {
    icon: Car,
    title: "Fleet Management",
    description: "Managing and maintaining a modern fleet of operational vehicles nationwide.",
  },
  {
    icon: Wrench,
    title: "Maintenance Support",
    description: "Ongoing maintenance and repair services for all police equipment and facilities.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="Our Services" breadcrumb="What We Do" />

        {/* Services Overview */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-[#c9a227] font-semibold mb-2">WHAT WE DO</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-4">Our Core Services</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                The Nigeria Police Trust Fund provides comprehensive support to the Nigeria Police Force through various
                programs and initiatives designed to enhance policing capabilities.
              </p>
            </div>

            <div className="space-y-16">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 bg-[#1a5632] rounded-full flex items-center justify-center mb-6">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1a5632] mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-3">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-600">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="rounded-lg shadow-xl w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <StatisticsSection />

        {/* Additional Services */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-[#c9a227] font-semibold mb-2">MORE SERVICES</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-4">Additional Support</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalServices.map((service, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-[#1a5632] rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a5632] mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
