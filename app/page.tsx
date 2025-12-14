import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { HabitCycleSection } from "@/components/habit-cycle-section"
import { BenefitsSection } from "@/components/benefits-section"
import { PricingCard } from "@/components/pricing-card"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <HabitCycleSection />
      <BenefitsSection />
      <PricingCard />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
