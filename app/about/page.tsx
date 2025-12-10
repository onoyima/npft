import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CoreValues } from "@/components/core-values"
import { Target, Eye, Award, Users, Shield, FileCheck } from "lucide-react"

const objectives = [
  {
    icon: Shield,
    title: "Training & Retraining",
    description:
      "Facilitate comprehensive training programs for police personnel to enhance their skills and capabilities.",
  },
  {
    icon: Award,
    title: "Equipment Procurement",
    description: "Procure modern equipment and technology to support effective law enforcement operations.",
  },
  {
    icon: Users,
    title: "Welfare Improvement",
    description: "Improve the welfare and working conditions of police officers and their families.",
  },
  {
    icon: FileCheck,
    title: "Infrastructure Development",
    description: "Construct and renovate police stations, barracks, and training facilities across Nigeria.",
  },
]

const leadership = [
  {
    name: "Ahmed Aliyu Sokoto",
    position: "Executive Secretary",
    image: "/nptf-executive-secretary-portrait.jpg",
  },
  {
    name: "DIG Zanna Ibrahim",
    position: "Board Member",
    image: "/nptf-board-member-1-portrait.jpg",
  },
  {
    name: "Mrs. Folashade Ogunsola",
    position: "Director of Finance",
    image: "/nptf-director-finance-portrait.jpg",
  },
  {
    name: "Mr. Bello Mohammed",
    position: "Director of Operations",
    image: "/nptf-director-operations-portrait.jpg",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="About Us" breadcrumb="Who We Are" />

        {/* About Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-[#c9a227] font-semibold mb-2">WHO WE ARE</p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-6">Nigeria Police Trust Fund</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The Nigeria Police Trust Fund (NPTF) was established by the Nigeria Police Trust Fund (Establishment)
                  Act 2019. The Fund was set up to facilitate the provision of funding and other resources to the
                  Nigeria Police Force for the training and retraining of personnel, procurement of equipment, and
                  general improvement of policing in Nigeria.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The NPTF is governed by a Board of Trustees comprising representatives from the Federal Government,
                  the Nigeria Police Force, and the private sector. The Fund is managed by an Executive Secretary
                  appointed by the President of the Federal Republic of Nigeria.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Since its establishment, NPTF has made significant strides in modernizing the Nigeria Police Force,
                  providing training to thousands of officers, procuring modern equipment, and improving police
                  infrastructure across the country.
                </p>
              </div>
              <div>
                <img
                  src="/nptf-headquarters-building-abuja.jpg"
                  alt="NPTF Headquarters"
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="vision" className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="w-16 h-16 bg-[#1a5632] rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#1a5632] mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To build a well-trained, well-equipped, highly motivated, and citizen-friendly Police Force capable of
                  meeting international standards and earning public trust and confidence.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="w-16 h-16 bg-[#c9a227] rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#1a5632] mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide adequate funding and resources for the training and retraining of Police personnel,
                  procurement of equipment, and improvement of the welfare and working conditions of police officers in
                  Nigeria.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-[#c9a227] font-semibold mb-2">OUR MANDATE</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-4">Key Objectives</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {objectives.map((objective, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-[#1a5632] rounded-full flex items-center justify-center mx-auto mb-4">
                    <objective.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a5632] mb-3">{objective.title}</h3>
                  <p className="text-gray-600">{objective.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <div id="values">
          <CoreValues />
        </div>

        {/* Leadership */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-[#c9a227] font-semibold mb-2">OUR TEAM</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-4">Leadership</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((leader, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg text-center">
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1a5632]">{leader.name}</h3>
                    <p className="text-[#c9a227]">{leader.position}</p>
                  </div>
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
