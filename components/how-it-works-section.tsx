import { Card } from "@/components/ui/card"
import { BookOpen, Headphones, Heart } from "lucide-react"

const steps = [
  {
    icon: BookOpen,
    title: "Palavra",
    description: "Leia um texto bíblico selecionado com reflexões práticas para seu dia",
    time: "5 min",
    verse: '"Lâmpada para os meus pés é a tua palavra" - Salmos 119:105',
  },
  {
    icon: Headphones,
    title: "Áudio",
    description: "Ouça uma meditação guiada que aprofunda o ensinamento e acalma sua alma",
    time: "7 min",
    verse: '"A fé vem pelo ouvir" - Romanos 10:17',
  },
  {
    icon: Heart,
    title: "Oração",
    description: "Pratique oração guiada para aplicar o aprendizado e fortalecer sua comunhão",
    time: "3 min",
    verse: '"Orai sem cessar" - 1 Tessalonicenses 5:17',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Apenas 15 Minutos por Dia</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Um método simples e completo para construir sua vida espiritual com consistência
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 space-y-4 relative overflow-hidden hover:shadow-lg transition-shadow">
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {index + 1}
              </div>

              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <step.icon className="w-8 h-8 text-primary" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-card-foreground">{step.title}</h3>
                  <span className="text-sm text-muted-foreground px-2 py-1 bg-muted rounded-md">{step.time}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm italic text-muted-foreground text-pretty">{step.verse}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
