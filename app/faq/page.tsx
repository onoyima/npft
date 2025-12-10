import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    category: "General",
    questions: [
      {
        question: "What is the Nigeria Police Trust Fund (NPTF)?",
        answer:
          "The Nigeria Police Trust Fund (NPTF) is a Federal Government agency established by the Nigeria Police Trust Fund (Establishment) Act 2019. It was set up to facilitate the provision of funding and other resources to the Nigeria Police Force for training, equipment procurement, and general improvement of policing in Nigeria.",
      },
      {
        question: "When was NPTF established?",
        answer:
          "The NPTF was established in 2019 through an Act of the National Assembly and signed into law by President Muhammadu Buhari. The Fund became operational shortly after with the appointment of its Board of Trustees and Executive Secretary.",
      },
      {
        question: "Who oversees the operations of NPTF?",
        answer:
          "The NPTF is governed by a Board of Trustees comprising representatives from the Federal Government, the Nigeria Police Force, and the private sector. The day-to-day operations are managed by an Executive Secretary appointed by the President of the Federal Republic of Nigeria.",
      },
    ],
  },
  {
    category: "Funding & Resources",
    questions: [
      {
        question: "How is NPTF funded?",
        answer:
          "The NPTF is funded through multiple sources including: annual budgetary allocation from the Federal Government, 0.5% of the total revenue accruing to the Federation Account, 0.005% of the net profit of companies operating in Nigeria, grants and donations from individuals and organizations, and other sources as may be determined by the Board.",
      },
      {
        question: "How are NPTF funds utilized?",
        answer:
          "NPTF funds are utilized for: training and retraining of police personnel, procurement of equipment and technology, construction and renovation of police infrastructure, improvement of police welfare, research and development in policing, and other activities that enhance the effectiveness of the Nigeria Police Force.",
      },
      {
        question: "Can private organizations contribute to NPTF?",
        answer:
          "Yes, private organizations can contribute to the NPTF through various means including direct donations, sponsorship of specific projects, and partnership arrangements. Such contributions are tax-deductible as provided by law.",
      },
    ],
  },
  {
    category: "Training & Development",
    questions: [
      {
        question: "What types of training does NPTF provide?",
        answer:
          "NPTF provides various training programs including: basic police training and refresher courses, specialized training in crime investigation and forensics, leadership and management development, human rights and community policing, counter-terrorism and intelligence training, and digital/cyber policing.",
      },
      {
        question: "Who is eligible for NPTF training programs?",
        answer:
          "NPTF training programs are primarily designed for serving members of the Nigeria Police Force at all levels. Selection for specific programs is based on operational needs and recommendations from Police Command.",
      },
    ],
  },
  {
    category: "Equipment & Infrastructure",
    questions: [
      {
        question: "What equipment does NPTF procure for the Police?",
        answer:
          "NPTF procures a wide range of equipment including: patrol vehicles and motorcycles, communication equipment and radios, personal protective equipment, forensic and investigative tools, IT infrastructure and software, and modern weapons and ammunition.",
      },
      {
        question: "How does NPTF decide on infrastructure projects?",
        answer:
          "Infrastructure projects are prioritized based on: needs assessment conducted across all police formations, strategic importance of locations, condition of existing facilities, input from Police Command and State governments, and available funding resources.",
      },
    ],
  },
  {
    category: "Accountability",
    questions: [
      {
        question: "How does NPTF ensure transparency in its operations?",
        answer:
          "NPTF ensures transparency through: regular audits by the Office of the Auditor-General, publication of annual reports and financial statements, oversight by the National Assembly, public procurement processes, and stakeholder engagement and feedback mechanisms.",
      },
      {
        question: "How can I report concerns or provide feedback to NPTF?",
        answer:
          "Concerns and feedback can be submitted through: our official email at info@nptf.gov.ng, the contact form on our website, direct correspondence to our headquarters in Abuja, or through our social media channels. All concerns are treated with utmost confidentiality.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHeader title="Frequently Asked Questions" breadcrumb="FAQ" />

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="w-16 h-16 bg-[#1a5632] rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="h-8 w-8 text-white" />
                </div>
                <p className="text-gray-600">
                  Find answers to commonly asked questions about the Nigeria Police Trust Fund. If you can't find what
                  you're looking for, please contact us.
                </p>
              </div>

              <div className="space-y-8">
                {faqs.map((section, sectionIndex) => (
                  <div key={sectionIndex}>
                    <h2 className="text-xl font-bold text-[#1a5632] mb-4 pb-2 border-b-2 border-[#c9a227]">
                      {section.category}
                    </h2>
                    <Accordion type="single" collapsible className="space-y-2">
                      {section.questions.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`${sectionIndex}-${index}`}
                          className="bg-gray-50 rounded-lg px-4"
                        >
                          <AccordionTrigger className="text-left font-semibold text-gray-800 hover:text-[#1a5632]">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 leading-relaxed">{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))}
              </div>

              {/* Contact CTA */}
              <div className="mt-12 bg-[#1a5632] rounded-lg p-8 text-center text-white">
                <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
                <p className="mb-6 text-green-100">
                  Can't find the answer you're looking for? Our team is here to help.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-[#c9a227] hover:bg-[#b08f1f] text-white border-0">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
