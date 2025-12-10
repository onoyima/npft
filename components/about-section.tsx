import { Target, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#c9a227] font-semibold mb-2">ABOUT US</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-6">Nigeria Police Trust Fund</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              The Nigeria Police Trust Fund (NPTF) was established to facilitate the provision of funding and other
              resources to the Nigeria Police Force for the training and retraining of police personnel, procurement of
              equipment, and the general improvement of policing in Nigeria.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#1a5632] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1a5632] mb-1">Our Vision</h3>
                  <p className="text-gray-600">
                    To build a well-trained, well-equipped, and motivated police force capable of meeting international
                    standards.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#c9a227] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1a5632] mb-1">Our Mission</h3>
                  <p className="text-gray-600">
                    To provide resources for training, equipment, and welfare of police personnel while ensuring
                    transparency and accountability.
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-[#1a5632] hover:bg-[#143d26] text-white">
              Read More About Us
            </Button>
          </div>

          <div className="relative">
            <img
              src="/nigerian-police-officers-in-professional-setting.jpg"
              alt="Nigeria Police officers"
              className="rounded-lg shadow-xl w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#c9a227] text-white p-6 rounded-lg shadow-lg hidden md:block">
              <p className="text-4xl font-bold">2019</p>
              <p className="text-sm">Established</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
