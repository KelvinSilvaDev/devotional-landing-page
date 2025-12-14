"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PricingCard() {
  const scrollToSignup = () => {
    const ctaSection = document.getElementById("signup-form")
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Investimento Acessível Para Sua Vida Espiritual
          </h2>
          <p className="text-xl text-muted-foreground">
            Menos que um café por mês para transformar sua caminhada com Cristo
          </p>
        </div>

        <Card className="p-8 md:p-12 max-w-md mx-auto text-center space-y-6 border-2 border-primary">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-primary font-semibold">Plano Mensal</p>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-bold text-foreground">R$ 4,99</span>
              <span className="text-muted-foreground">/mês</span>
            </div>
            <p className="text-sm text-muted-foreground">Após 21 dias grátis</p>
          </div>

          <div className="space-y-3 text-left py-6">
            {[
              "Devocionais diários ilimitados",
              "Áudios de meditação guiada",
              "Orações estruturadas",
              "Acompanhamento de progresso",
              "Recursos offline disponíveis",
              "Comunidade de apoio",
              "Conteúdo pastoral revisado",
              "Cancele quando quiser",
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <p className="text-card-foreground">{feature}</p>
              </div>
            ))}
          </div>

          <Button size="lg" className="w-full text-lg py-6" onClick={scrollToSignup}>
            Começar 21 Dias Grátis
          </Button>

          <p className="text-xs text-muted-foreground">
            Sem compromisso • Sem taxas ocultas • Cancele a qualquer momento
          </p>
        </Card>
      </div>
    </section>
  )
}
