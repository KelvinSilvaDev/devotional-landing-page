import { Card } from "@/components/ui/card"
import { Zap, Repeat, Trophy } from "lucide-react"

export function HabitCycleSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">O Poder do Hábito Espiritual</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Baseado em princípios científicos e bíblicos para transformar sua rotina
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 text-center space-y-4 bg-gradient-to-br from-card to-muted/20">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground">Gatilho</h3>
            <p className="text-muted-foreground leading-relaxed">
              Notificação matinal no mesmo horário todos os dias para ativar seu compromisso
            </p>
          </Card>

          <Card className="p-8 text-center space-y-4 bg-gradient-to-br from-card to-muted/20">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Repeat className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground">Rotina</h3>
            <p className="text-muted-foreground leading-relaxed">
              Sequência simples de 3 passos: ler, ouvir e orar - sempre na mesma ordem
            </p>
          </Card>

          <Card className="p-8 text-center space-y-4 bg-gradient-to-br from-card to-muted/20">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground">Recompensa</h3>
            <p className="text-muted-foreground leading-relaxed">
              Paz interior, crescimento espiritual e conquistas visuais da sua jornada
            </p>
          </Card>
        </div>

        <Card className="p-8 md:p-12 bg-primary text-primary-foreground">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="text-3xl font-bold">{"21 Dias Para Transformar Sua Vida"}</h3>
            <p className="text-lg text-primary-foreground/90 leading-relaxed text-pretty">
              {
                "Estudos mostram que leva 21 dias para formar um novo hábito. Combine isso com o poder transformador da Palavra de Deus e você terá uma fundação sólida para toda a vida."
              }
            </p>
            <blockquote className="text-xl italic border-l-4 border-primary-foreground/50 pl-6 text-left">
              {"E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento"}
              <footer className="text-base not-italic mt-2 text-primary-foreground/80">- Romanos 12:2</footer>
            </blockquote>
          </div>
        </Card>
      </div>
    </section>
  )
}
