import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const news = [
  {
    title: "NPTF Conducts Training Workshop on Public Order Policing",
    date: "December 5, 2025",
    excerpt:
      "The Nigeria Police Trust Fund successfully conducted a comprehensive training workshop on public order policing for officers across various commands.",
    image: "/police-training-workshop-nigeria.jpg",
    slug: "training-workshop-public-order",
  },
  {
    title: "NPTF Presents 2025 Budget to National Assembly",
    date: "November 28, 2025",
    excerpt:
      "The Executive Secretary of NPTF presented the 2025 budget proposal to the National Assembly, outlining plans for police modernization.",
    image: "/budget-presentation-national-assembly-nigeria.jpg",
    slug: "budget-presentation-2025",
  },
  {
    title: "Commissioning of New Project Vehicles",
    date: "November 15, 2025",
    excerpt:
      "NPTF commissioned a new fleet of patrol vehicles and operational equipment to enhance police mobility and response capabilities.",
    image: "/new-police-patrol-vehicles-nigeria.jpg",
    slug: "new-project-vehicles",
  },
]

export function NewsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-end mb-12">
          <div>
            <p className="text-[#c9a227] font-semibold mb-2">LATEST UPDATES</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a5632]">NPTF News</h2>
          </div>
          <Link href="/news">
            <Button
              variant="outline"
              className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white mt-4 md:mt-0 bg-transparent"
            >
              View All News
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <article
              key={index}
              className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1a5632] mb-3 line-clamp-2 group-hover:text-[#c9a227] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{item.excerpt}</p>
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center text-[#1a5632] font-semibold hover:text-[#c9a227] transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
