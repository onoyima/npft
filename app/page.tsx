import { Header } from "@/components/header"
import { HeroSlider } from "@/components/hero-slider"
import { CoreValues } from "@/components/core-values"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { StatisticsSection } from "@/components/statistics-section"
import { NewsSection } from "@/components/news-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSlider />
        <CoreValues />
        <AboutSection />
        <ServicesSection />
        <StatisticsSection />
        <NewsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
