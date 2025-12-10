import { Shield, Award, Heart, Users, Lightbulb } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Honesty, Transparency & Accountability",
    description:
      "At the heart of our operations lies a firm commitment to honesty, transparency, and accountability. We uphold the highest ethical standards, ensuring that every action we take is open, truthful, and in the best interest of the public.",
  },
  {
    icon: Award,
    title: "Industry & Professionalism",
    description:
      "We are dedicated to hard work, excellence, and maintaining the highest standards of professionalism. Through relentless commitment and expert service delivery, we strive to inspire confidence and set a benchmark for others to follow.",
  },
  {
    icon: Lightbulb,
    title: "Self-Confidence & Moral Courage",
    description:
      "We believe in ourselves and our mission, standing firm in the face of challenges. Guided by strong moral principles, we make decisions with integrity, even when they are difficult, ensuring we always act in the best interest of those we serve.",
  },
  {
    icon: Heart,
    title: "Discipline & Decency",
    description:
      "We uphold the highest standards of discipline and personal conduct, treating everyone with respect, fairness, and dignity. Our commitment to decency guides our actions and strengthens trust in all we do.",
  },
  {
    icon: Users,
    title: "Cooperation & Team-Spirit",
    description:
      "We foster a culture of collaboration, valuing each member's contribution and working together toward shared goals. Through unity and mutual support, we achieve greater success and lasting impact.",
  },
]

export function CoreValues() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[#c9a227] font-semibold mb-2">OUR FOUNDATION</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632] mb-4">Core Values</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The principles that guide our operations and define our commitment to building a better police force for
            Nigeria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 bg-[#1a5632] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#c9a227] transition-colors">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1a5632] mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
