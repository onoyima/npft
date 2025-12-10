import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Calendar, ArrowRight, Search } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const newsArticles = [
  {
    title: "NPTF Conducts Training Workshop on Public Order Policing",
    date: "December 5, 2025",
    category: "Training",
    excerpt:
      "The Nigeria Police Trust Fund successfully conducted a comprehensive training workshop on public order policing for officers across various commands, enhancing their ability to manage crowds and maintain peace during public events.",
    image: "/police-training-workshop-nigeria.jpg",
    slug: "training-workshop-public-order",
  },
  {
    title: "NPTF Presents 2025 Budget to National Assembly",
    date: "November 28, 2025",
    category: "Governance",
    excerpt:
      "The Executive Secretary of NPTF presented the 2025 budget proposal to the National Assembly, outlining comprehensive plans for police modernization and development across all 36 states.",
    image: "/budget-presentation-national-assembly-nigeria.jpg",
    slug: "budget-presentation-2025",
  },
  {
    title: "Commissioning of New Project Vehicles",
    date: "November 15, 2025",
    category: "Equipment",
    excerpt:
      "NPTF commissioned a new fleet of patrol vehicles and operational equipment to enhance police mobility and response capabilities in urban and rural areas.",
    image: "/new-police-patrol-vehicles-nigeria.jpg",
    slug: "new-project-vehicles",
  },
  {
    title: "Pre-Retirement Management Workshop for Senior Officers",
    date: "November 8, 2025",
    category: "Welfare",
    excerpt:
      "A specialized workshop was held to prepare senior police officers for retirement, covering financial planning, health management, and post-service opportunities.",
    image: "/police-retirement-workshop-nigeria.jpg",
    slug: "pre-retirement-workshop",
  },
  {
    title: "NPTF Partners with International Police Organizations",
    date: "October 25, 2025",
    category: "Partnership",
    excerpt:
      "The Nigeria Police Trust Fund signed new partnership agreements with international police organizations to enhance training programs and knowledge exchange.",
    image: "/nptf-international-partnership-meeting.jpg",
    slug: "international-partnership",
  },
  {
    title: "New Police Barracks Commissioned in Lagos",
    date: "October 12, 2025",
    category: "Infrastructure",
    excerpt:
      "The NPTF commissioned a new state-of-the-art police barracks in Lagos, providing modern accommodation for officers and their families.",
    image: "/new-police-barracks-lagos-nigeria.jpg",
    slug: "lagos-barracks-commissioning",
  },
]

const categories = ["All", "Training", "Equipment", "Infrastructure", "Welfare", "Governance", "Partnership"]

export default function NewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="News & Updates" breadcrumb="NPTF News" />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Search and Filter */}
            <div className="flex flex-wrap gap-4 mb-12 justify-between items-center">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === "All" ? "default" : "outline"}
                    size="sm"
                    className={
                      category === "All"
                        ? "bg-[#1a5632] hover:bg-[#143d26] text-white"
                        : "border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder="Search news..." className="pl-10" />
              </div>
            </div>

            {/* News Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.map((article, index) => (
                <article
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
                >
                  <div className="overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="bg-[#1a5632] text-white text-xs px-3 py-1 rounded-full">{article.category}</span>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-[#1a5632] mb-3 line-clamp-2 group-hover:text-[#c9a227] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center text-[#1a5632] font-semibold hover:text-[#c9a227] transition-colors"
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <Button
                variant="outline"
                className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
              >
                Previous
              </Button>
              <Button className="bg-[#1a5632] hover:bg-[#143d26] text-white">1</Button>
              <Button
                variant="outline"
                className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
              >
                2
              </Button>
              <Button
                variant="outline"
                className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
              >
                3
              </Button>
              <Button
                variant="outline"
                className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
              >
                Next
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
