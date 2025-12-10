import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Calendar, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

const pressReleases = [
  {
    title: "NPTF Announces Major Investment in Police Training Infrastructure",
    date: "December 1, 2025",
    summary:
      "The Nigeria Police Trust Fund today announced a major investment of ₦50 billion in police training infrastructure across Nigeria.",
  },
  {
    title: "Statement on Partnership with INTERPOL",
    date: "November 20, 2025",
    summary:
      "NPTF is pleased to announce a new partnership with INTERPOL to enhance international cooperation in combating transnational crime.",
  },
  {
    title: "Q3 2025 Progress Report Released",
    date: "October 15, 2025",
    summary:
      "The Fund has released its Q3 2025 progress report, highlighting significant achievements in training and equipment provision.",
  },
  {
    title: "Response to Media Queries on Equipment Procurement",
    date: "September 28, 2025",
    summary:
      "In response to recent media queries, NPTF provides clarification on the procurement process for police equipment.",
  },
  {
    title: "Announcement of New Training Partnership with UK Police",
    date: "September 10, 2025",
    summary:
      "NPTF announces a new training partnership with UK police agencies to enhance specialized policing skills.",
  },
]

export default function PressPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="Press Releases" breadcrumb="Press" />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {pressReleases.map((release, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border-l-4 border-[#1a5632]"
                  >
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{release.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1a5632] mb-3">{release.title}</h3>
                    <p className="text-gray-600 mb-4">{release.summary}</p>
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#1a5632] text-[#1a5632] hover:bg-[#1a5632] hover:text-white bg-transparent"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Read Full Release
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227] hover:text-white bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
