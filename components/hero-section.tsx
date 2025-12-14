"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const scrollToSignup = () => {
    const ctaSection = document.getElementById("signup-form")
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  const scrollToHowItWorks = () => {
    const howItWorks = document.getElementById("how-it-works")
    if (howItWorks) {
      howItWorks.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Transforme sua vida espiritual em 21 dias
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-balance text-foreground leading-tight">
            Cultive o Hábito da
            <span className="block text-primary mt-2">Comunhão Diária</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Um devocional completo para novos convertidos. Palavra, áudio e oração para fortalecer suas raízes em Cristo
            todos os dias.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/devocional">
              <Button size="lg" className="text-lg px-8 py-6 gap-2">
                Iniciar Devocional Gratuito
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-transparent"
              onClick={scrollToHowItWorks}
            >
              Ver Como Funciona
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-2">
            ✓ Sem cartão de crédito • ✓ 21 dias grátis • ✓ Cancele quando quiser
          </p>
        </div>

        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <img
            src="/peaceful-morning-devotional-bible-coffee-notebook-.jpg"
            alt="Devocional matinal"
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
