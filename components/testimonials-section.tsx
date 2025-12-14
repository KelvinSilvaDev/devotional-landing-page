import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ana Silva",
    role: "Convertida há 3 meses",
    content:
      "Nunca consegui manter uma rotina de leitura bíblica até encontrar o Raízes da Fé. O áudio me ajuda muito quando estou no trânsito!",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    role: "Novo convertido",
    content:
      "As orações guiadas me ensinaram a conversar com Deus de verdade. Antes eu não sabia nem como começar a orar.",
    rating: 5,
  },
  {
    name: "Juliana Costa",
    role: "Convertida há 1 mês",
    content: "Em 21 dias minha vida mudou completamente. Agora não consigo passar um dia sem meu momento com Deus.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Histórias de Transformação</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Veja como outros novos convertidos estão fortalecendo suas raízes espirituais
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 space-y-4">
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-card-foreground leading-relaxed text-pretty">{`"${testimonial.content}"`}</p>

              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
